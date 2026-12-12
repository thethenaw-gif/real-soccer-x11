// Desenha a rec (.hbr2) quadro a quadro com o renderizador original do HaxBall
// (a cópia que vem no node-haxball), num canvas do Node. Nada é redesenhado "do zero":
// campo, textura, uniformes, avatares, nomes e o "Red Scores!" são os do jogo.
const { createCanvas, loadImage } = require("@napi-rs/canvas");

// O renderizador foi feito para o navegador: estes são os pedaços de "window" que ele usa
let relogio = 0;                                  // relógio falso: cada quadro avança o tempo certinho
const novoCanvas = (w = 1, h = 1) => {
  const c = createCanvas(w, h);
  c.style = {};
  c.getBoundingClientRect = () => ({ width: c.width, height: c.height });
  return c;
};
global.window = global.window || {};
Object.assign(global.window, {
  document: { createElement: () => novoCanvas() },
  performance: { now: () => relogio },
  devicePixelRatio: 1,
});

// O inicializador padrão carrega WebRTC para salas online. O worker usa só
// a API de replay do node-haxball 2.3.1 e suas dependências de leitura.
const core = require.resolve("node-haxball/src/api.js");
const requireHaxball = require("node:module").createRequire(core);
const API = require(core)({
  setTimeout, clearTimeout, setInterval, clearInterval, console,
  performance: require("node:perf_hooks").performance,
  crypto: require("node:crypto").webcrypto,
  requestAnimationFrame: (callback) => setTimeout(callback, 1000 / 60),
  cancelAnimationFrame: clearTimeout,
  JSON5: requireHaxball("json5"),
  pako: requireHaxball("pako"),
}, {});
const { desenharPlacar } = require("./placar");
const { desenharFaixa, fotoDoJogador } = require("./faixa");
const RenderizadorPadrao = require("node-haxball/examples/renderers/defaultRenderer.js");

const RED = 1, BLUE = 2;
const doisDigitos = (n) => String(n).padStart(2, "0");
const relogioDoJogo = (s) => `${doisDigitos(Math.floor(s / 60))}:${doisDigitos(Math.floor(s % 60))}`;

async function carregarTexturas(caminhos) {
  const imgs = {};
  for (const [nome, arq] of Object.entries(caminhos)) imgs[nome] = await loadImage(arq);
  return imgs;
}

// Abre uma rec. Devolve funções para andar nela e desenhar o quadro atual.
// opcoes: { largura, altura, zoom, texturas, marca }
function abrir(bytes, opcoes) {
  const canvas = novoCanvas(opcoes.largura, opcoes.altura);
  const rend = new RenderizadorPadrao(API, { canvas, images: opcoes.texturas, paintGame: true });
  rend.zoomCoeff = opcoes.zoom || 1;
  rend.showChatIndicators = false;
  rend.currentPlayerDistinction = false;
  rend.followMode = false;                        // a câmera é a de baixo (moverCamera)

  const fila = [];                                // o leitor da rec anda pelo "requestAnimationFrame": aqui é manual
  let chegou = false;
  const leitor = API.Replay.read(bytes, {}, {
    requestAnimationFrame: (f) => { fila.push(f); return fila.length; },
    cancelAnimationFrame: () => {},
  });
  leitor.librariesMap = {};
  leitor.onDestinationTimeReached = () => { chegou = true; };
  rend.room = leitor;
  rend.initialize();

  // Acompanha placar e partidas (cada "Começar jogo" na rec é um tempo da partida).
  // O HaxBall zera o placar a cada tempo e, no intervalo, a sala troca os times de cor. O placar do vídeo
  // é o da partida, pela cor de agora (como a sala mostra): no 2º tempo o Red soma o que esse time fez
  // como Blue no 1º tempo. base = gols dos tempos anteriores, [red, blue] pela cor de agora.
  // opcoes.jogoInicial / opcoes.bases (de gerar.js): em qual tempo o vídeo começa e o placar de antes de
  // cada tempo (o vídeo pula direto para o lance e não passa pelos tempos anteriores)
  let jogo = (opcoes.jogoInicial || 1) - 1, ultimoGs = null, placar = [0, 0], base = [0, 0];
  let golNoPlacar = null;                          // { time, quando (relógio falso), antes } para a animação do placar
  function acompanhar() {
    const gs = leitor.state.gameState;
    if (gs && gs !== ultimoGs) {
      if (jogo > 0) base = [base[1] + placar[1], base[0] + placar[0]];   // fim de um tempo: os times trocam de cor
      jogo++;
      if (opcoes.bases && opcoes.bases[jogo]) base = opcoes.bases[jogo].slice();
      placar = [gs.redScore, gs.blueScore]; golNoPlacar = null; rend.onGameStart();
    }
    ultimoGs = gs;
    if (!gs) return;
    for (const time of [RED, BLUE]) {
      if ((time === RED ? gs.redScore : gs.blueScore) > placar[time === RED ? 0 : 1]) {
        rend.onTeamGoal(time);
        golNoPlacar = { time, quando: relogio, antes: [base[0] + placar[0], base[1] + placar[1]] };
      }
    }
    placar = [gs.redScore, gs.blueScore];
  }
  // O estado do jogo com o placar da partida (somando os tempos)
  const comPlacarTotal = (gs) => gs && Object.assign(Object.create(gs), { redScore: base[0] + gs.redScore, blueScore: base[1] + gs.blueScore });

  function irPara(frame) {
    chegou = false;
    leitor.setCurrentFrameNo(Math.min(frame, leitor.maxFrameNo));
    let voltas = 0;
    while (!chegou && fila.length && voltas++ < 1e6) fila.shift()(relogio);
    acompanhar();
  }

  // Câmera do espectador, igual à do HaxBall: a cada frame do jogo (60 por segundo) anda 4% do caminho
  // até a bola e não mostra fora do campo. Feita aqui (e não no renderizador) para andar 60 vezes por
  // segundo mesmo desenhando só 30 quadros.
  let cam = null;
  function moverCamera() {
    const gs = leitor.state.gameState;
    if (!gs) return;
    const bola = gs.physicsState.discs[0].pos;
    if (!cam) cam = { x: bola.x, y: bola.y };
    cam.x += (bola.x - cam.x) * 0.04;
    cam.y += (bola.y - cam.y) * 0.04;
    const st = gs.stadium, z = rend.zoomCoeff;
    let vw = canvas.width / z;
    if (st.maxViewWidth > 0 && st.maxViewWidth < vw) vw = st.maxViewWidth;
    const vh = canvas.height * vw / canvas.width;
    cam.x = vw > 2 * st.width ? 0 : Math.max(-st.width + vw / 2, Math.min(st.width - vw / 2, cam.x));
    cam.y = vh > 2 * st.height ? 0 : Math.max(-st.height + vh / 2, Math.min(st.height - vh / 2, cam.y));
  }
  // Começo do clipe: câmera direto na bola (sem "viajar" pelo campo)
  function centralizar() { cam = null; moverCamera(); }

  // Desenha o quadro atual. dt = segundos desde o último quadro (para o "Red Scores!" animar no tempo certo).
  // gol (opcional): { info, t } = dados do gol e segundos desde que a bola entrou (a faixa de GOL aparece em t >= 0)
  const fotos = new WeakMap();
  function desenhar(dt, gol, perfil) {
    let inicio = perfil && performance.now();
    relogio += dt * 1000;
    if (cam) rend.setOrigin(cam);
    rend.render();
    if (perfil) {
      const agora = performance.now();
      perfil.campoMs += agora - inicio;
      inicio = agora;
    }
    const ctx = canvas.getContext("2d");
    if (opcoes.placar === "simples") barraDePlacar(ctx, comPlacarTotal(leitor.state.gameState), opcoes.marca);
    else {
      const gs = comPlacarTotal(leitor.state.gameState);
      const golP = golNoPlacar && { time: golNoPlacar.time, antes: golNoPlacar.antes, t: (relogio - golNoPlacar.quando) / 1000 };
      if (gs) desenharPlacar(ctx, gs, relogioDoJogo(gs.timeElapsed), opcoes.placarTamanho || 0.2, golP);
      marcaDagua(ctx, opcoes.marca);
    }
    if (perfil) {
      const agora = performance.now();
      perfil.placarMs += agora - inicio;
      inicio = agora;
    }
    if (gol && gol.t >= 0) {
      if (opcoes.placar === "simples") faixaDeGol(ctx, gol.info, gol.t);
      else {
        // Como o autor estava na hora do gol (uniforme e avatar): guardado no primeiro quadro da faixa
        if (!fotos.has(gol.info)) fotos.set(gol.info, fotoDoJogador(leitor.state, gol.info.autor, gol.info.time));
        desenharFaixa(ctx, gol.info, gol.t, fotos.get(gol.info), opcoes.faixaTamanho || 1, opcoes.faixaTema || "claro");
      }
      if (perfil) perfil.faixaMs += performance.now() - inicio;
    }
    return canvas;
  }

  return {
    leitor, canvas, irPara, centralizar, moverCamera, desenhar,
    get jogo() { return jogo; },
    get totalFrames() { return leitor.maxFrameNo; },
    fechar: () => { try { leitor.destroy(); } catch (e) { /* já fechado */ } },
  };
}

// A barrinha do topo do HaxBall (placar e relógio), que no jogo fica fora do canvas
function barraDePlacar(ctx, gs, marca) {
  if (!gs) return;
  ctx.save();
  ctx.resetTransform();
  const s = ctx.canvas.height / 540;              // tudo proporcional ao tamanho do vídeo
  const h = 30 * s, y = 10 * s, x = 10 * s;
  ctx.font = `bold ${18 * s}px "Open Sans", "Liberation Sans", Arial, sans-serif`;
  ctx.textBaseline = "middle";
  const placar = `${gs.redScore} - ${gs.blueScore}`, tempo = relogioDoJogo(gs.timeElapsed);
  const wPlacar = ctx.measureText(placar).width, wTempo = ctx.measureText(tempo).width;
  const q = 14 * s, gap = 8 * s;
  const largura = gap + q + gap + wPlacar + gap + q + gap * 2 + wTempo + gap;
  ctx.fillStyle = "rgba(26, 33, 37, 0.85)";
  ctx.beginPath();
  ctx.roundRect(x, y, largura, h, 5 * s);
  ctx.fill();
  let cx = x + gap;
  const meio = y + h / 2;
  ctx.fillStyle = "#E56E56"; ctx.fillRect(cx, meio - q / 2, q, q); cx += q + gap;
  ctx.fillStyle = "#FFFFFF"; ctx.fillText(placar, cx, meio + 1 * s); cx += wPlacar + gap;
  ctx.fillStyle = "#5689E5"; ctx.fillRect(cx, meio - q / 2, q, q); cx += q + gap * 2;
  ctx.fillStyle = "#FFFFFF"; ctx.fillText(tempo, cx, meio + 1 * s);
  marcaDagua(ctx, marca);
  ctx.restore();
}

// Nome da sala no canto de cima à direita (opcional)
function marcaDagua(ctx, marca) {
  if (!marca) return;
  ctx.save();
  ctx.resetTransform();
  const s = ctx.canvas.height / 540, y = 10 * s;
  ctx.textBaseline = "middle";
  {
    ctx.font = `bold ${14 * s}px "Open Sans", "Liberation Sans", Arial, sans-serif`;
    const w = ctx.measureText(marca).width;
    ctx.fillStyle = "rgba(26, 33, 37, 0.7)";
    ctx.beginPath();
    ctx.roundRect(ctx.canvas.width - w - 26 * s, y + 3 * s, w + 16 * s, 24 * s, 5 * s);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(marca, ctx.canvas.width - w - 18 * s, y + 16 * s);
  }
  ctx.restore();
}

// ---------- Faixa de GOL (animação própria, embaixo do vídeo) ----------
const COR_TIME = { 1: ["#E56E56", "#9E3424"], 2: ["#5689E5", "#24479E"] };
const FONTE = (peso, tam) => `${peso} ${tam}px "Arial Black", "Liberation Sans", Arial, sans-serif`;
const suave = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);              // desacelera no fim
const mola = (x) => { x = Math.min(1, Math.max(0, x)); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

// info: { time (1 red, 2 blue), autor, assist, contra, placar ("1 x 0"), quando } — o que tiver
function faixaDeGol(ctx, info, t) {
  const W = ctx.canvas.width, H = ctx.canvas.height, s = H / 540;
  const [cor, corEscura] = COR_TIME[info.time] || ["#8E8E93", "#4A4A4F"];
  ctx.save();
  ctx.resetTransform();

  // Clarão rápido na hora do gol
  if (t < 0.25) { ctx.fillStyle = `rgba(255,255,255,${0.35 * (1 - t / 0.25)})`; ctx.fillRect(0, 0, W, H); }

  // A faixa sobe de baixo
  const altura = 78 * s, margem = 14 * s;
  const sobe = mola(t / 0.45);
  const y = H - margem - altura * sobe - (1 - sobe) * margem;
  const x = margem, largura = W - 2 * margem;
  ctx.globalAlpha = suave(t / 0.2);
  ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 12 * s; ctx.shadowOffsetY = 3 * s;
  const fundo = ctx.createLinearGradient(x, 0, x + largura, 0);
  fundo.addColorStop(0, corEscura); fundo.addColorStop(0.45, cor); fundo.addColorStop(1, corEscura);
  ctx.fillStyle = fundo;
  ctx.beginPath(); ctx.roundRect(x, y, largura, altura, 10 * s); ctx.fill();
  ctx.shadowColor = "transparent";

  // Listras diagonais passando (brilho)
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, largura, altura, 10 * s); ctx.clip();
  const passo = 46 * s, desloca = (t * 160 * s) % passo;
  ctx.fillStyle = "rgba(255,255,255,0.07)";
  for (let k = -2; k * passo < largura + altura; k++) {
    const bx = x + k * passo + desloca;
    ctx.beginPath(); ctx.moveTo(bx, y + altura); ctx.lineTo(bx + 18 * s, y + altura); ctx.lineTo(bx + 18 * s + altura * 0.6, y); ctx.lineTo(bx + altura * 0.6, y); ctx.fill();
  }
  const brilho = ((t - 0.3) / 0.6);                // uma faixa de luz atravessa uma vez
  if (brilho > 0 && brilho < 1) {
    const bx = x - 120 * s + (largura + 240 * s) * brilho;
    const g = ctx.createLinearGradient(bx - 60 * s, 0, bx + 60 * s, 0);
    g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, "rgba(255,255,255,0.35)"); g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g; ctx.fillRect(bx - 60 * s, y, 120 * s, altura);
  }
  ctx.restore();

  // "GOL!" grande à esquerda, com um pulo no começo
  const pulo = 1 + 0.35 * Math.max(0, 1 - t / 0.35) * Math.sin(Math.min(1, t / 0.35) * Math.PI);
  ctx.textBaseline = "middle";
  const meio = y + altura / 2;
  ctx.save();
  const gx = x + 22 * s;
  ctx.translate(gx, meio); ctx.scale(pulo, pulo);
  ctx.font = FONTE("italic 900", 44 * s);
  ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillText("GOL!", 3 * s, 3 * s);
  ctx.fillStyle = "#FFFFFF"; ctx.fillText("GOL!", 0, 0);
  const wGol = ctx.measureText("GOL!").width;
  ctx.restore();

  // Bola (desenhada) ao lado do GOL!
  const bx = gx + wGol + 26 * s, br = 13 * s, gira = t * 6;
  ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#111"; ctx.lineWidth = 2 * s;
  ctx.beginPath(); ctx.arc(bx, meio, br, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#111";
  ctx.beginPath();
  for (let k = 0; k < 5; k++) { const a = gira + k * Math.PI * 2 / 5; ctx[k ? "lineTo" : "moveTo"](bx + Math.cos(a) * br * 0.42, meio + Math.sin(a) * br * 0.42); }
  ctx.fill();

  // Autor e detalhes (entram deslizando)
  const tx = bx + br + 22 * s, entra = suave((t - 0.15) / 0.4);
  ctx.globalAlpha = entra;
  const nome = info.autor ? (info.contra ? `${info.autor} (contra)` : info.autor) : `do ${info.time === 2 ? "Blue" : "Red"}`;
  ctx.font = FONTE("bold", 26 * s);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(cortar(ctx, nome, largura * 0.5), tx + (1 - entra) * 40 * s, meio - 11 * s);
  const det = [info.assist ? `assist. ${info.assist}` : "", info.quando || ""].filter(Boolean).join("  ·  ");
  if (det) {
    ctx.font = FONTE("bold", 15 * s);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillText(cortar(ctx, det, largura * 0.5), tx + (1 - entra) * 60 * s, meio + 17 * s);
  }

  // Placar à direita
  if (info.placar) {
    const [r, b] = info.placar.split(" x ");
    ctx.font = FONTE("900", 30 * s);
    const texto = `${r}  x  ${b}`, wt = ctx.measureText(texto).width;
    const px = x + largura - wt - 70 * s, ph = 46 * s;
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath(); ctx.roundRect(px - 20 * s, meio - ph / 2, wt + 76 * s, ph, 8 * s); ctx.fill();
    ctx.fillStyle = "#E56E56"; ctx.fillRect(px - 8 * s, meio - 8 * s, 14 * s, 16 * s);
    ctx.fillStyle = "#5689E5"; ctx.fillRect(px + wt + 30 * s, meio - 8 * s, 14 * s, 16 * s);
    ctx.fillStyle = "#FFFFFF"; ctx.fillText(texto, px + 14 * s, meio + 1 * s);
  }
  ctx.restore();
}

function cortar(ctx, texto, max) {
  if (ctx.measureText(texto).width <= max) return texto;
  while (texto.length > 1 && ctx.measureText(texto + "…").width > max) texto = texto.slice(0, -1);
  return texto + "…";
}

module.exports = { abrir, carregarTexturas, relogioDoJogo, API };
