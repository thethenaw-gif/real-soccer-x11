// Placar do vídeo (no alto, no meio): bolinhas de vidro do Red e do Blue, nomes dos times, placar no
// centro e o relógio embaixo, com o "capacete" verde e o ET em cima.
//
// Tudo é desenhado numa "prancheta" de referência (as medidas abaixo) e depois escalado para o tamanho do
// vídeo. A parte que não muda (formas, bolinhas, nomes) é desenhada uma vez só e guardada; a cada quadro
// só entram o placar e o relógio.
const path = require("path");
const { createCanvas, GlobalFonts } = require("@napi-rs/canvas");

// Fonte dos números e nomes: Bebas Neue (licença livre SIL OFL, arquivo na pasta fontes/)
const FONTE = "Bebas Neue";
try { GlobalFonts.registerFromPath(path.join(__dirname, "fontes", "BebasNeue-Regular.ttf"), FONTE); } catch (e) { /* usa a do sistema */ }
const fonte = (tam) => `${tam}px "${FONTE}", "Liberation Sans", Arial, sans-serif`;

const COR = {
  verde: "#0E4A43", verdeClaro: "#16625A", creme: "#F3EEE6",
  vinho: "#660C3D", amarelo: "#FCC536", linha: "rgba(243,238,230,0.75)",
};

// Prancheta de referência: o placar ocupa x 85..1585 e y 125..515
const CAIXA = { x: 85, y: 125, w: 1500, h: 390 };
const MEIO = 835;

const cache = new Map();          // tamanho do vídeo -> { img, k, ox, oy }

function desenharFundo(ctx) {
  // ---- Barra de cima (verde), com a cúpula no meio ----
  const R = 118, cy = 243;
  const a0 = Math.atan2(185 - cy, 732 - MEIO), a1 = Math.atan2(185 - cy, 938 - MEIO);
  ctx.save();
  ctx.fillStyle = COR.verde;
  ctx.beginPath();
  ctx.moveTo(160, 248); ctx.lineTo(195, 185); ctx.lineTo(732, 185);
  ctx.arc(MEIO, cy, R, a0, a1);
  ctx.lineTo(1475, 185); ctx.lineTo(1510, 248); ctx.closePath();
  ctx.fill();
  // Pontas arredondadas onde ficam as bolinhas
  ctx.beginPath(); ctx.roundRect(85, 232, 260, 178, [89, 0, 0, 89]); ctx.fill();
  ctx.beginPath(); ctx.roundRect(1325, 232, 260, 178, [0, 89, 89, 0]); ctx.fill();
  // Caixa do relógio (amarela), que desce do centro
  ctx.fillStyle = COR.amarelo;
  ctx.fillRect(663, 380, 344, 135);
  ctx.restore();

  // Brilho leve no alto da barra verde
  const g = ctx.createLinearGradient(0, 125, 0, 250);
  g.addColorStop(0, "rgba(255,255,255,0.10)"); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(195, 185); ctx.lineTo(732, 185); ctx.arc(MEIO, cy, R, a0, a1); ctx.lineTo(1475, 185); ctx.lineTo(1490, 212); ctx.lineTo(180, 212); ctx.closePath(); ctx.fill();

  // ---- Faixas creme com os nomes (serrilhadas do lado das bolinhas) ----
  for (const lado of [-1, 1]) {
    ctx.save();
    if (lado === 1) { ctx.translate(2 * MEIO, 0); ctx.scale(-1, 1); }   // o lado direito é o espelho do esquerdo
    ctx.fillStyle = COR.creme;
    ctx.beginPath();
    ctx.moveTo(664, 243); ctx.lineTo(296, 243);
    const dentes = 5, alto = 165 / dentes;
    for (let i = 0; i < dentes; i++) { ctx.lineTo(272, 243 + alto * (i + 0.5)); ctx.lineTo(296, 243 + alto * (i + 1)); }
    ctx.lineTo(664, 408); ctx.closePath(); ctx.fill();
    // Enfeites da barra de cima: linhas finas e três pontinhos
    ctx.strokeStyle = COR.linha; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(268, 218); ctx.lineTo(500, 218); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(512, 210); ctx.lineTo(630, 210); ctx.lineTo(650, 230); ctx.stroke();
    ctx.fillStyle = COR.creme;
    for (const x of [432, 457, 483]) { ctx.beginPath(); ctx.arc(x, 203, 5, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }

  // ---- Caixa do placar (vinho) ----
  ctx.fillStyle = COR.vinho;
  ctx.fillRect(663, 243, 344, 157);

  // ---- Cúpula: arcos finos e o ET ----
  ctx.strokeStyle = "rgba(243,238,230,0.55)"; ctx.lineWidth = 3;
  for (const [r, ini, fim] of [[100, -2.75, -2.05], [100, -1.09, -0.39], [86, -2.6, -2.2], [86, -0.94, -0.54]]) {
    ctx.beginPath(); ctx.arc(MEIO, cy, r, ini, fim); ctx.stroke();
  }
  desenharEt(ctx, MEIO, 197);

  // ---- Bolinhas de vidro ----
  bolinha(ctx, 190, 321, ["#FF8A80", "#F21B1B", "#8E0000"]);
  bolinha(ctx, 1480, 321, ["#8AC4FF", "#1D74F0", "#062F7A"]);

}

function desenharEt(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = COR.creme;
  ctx.beginPath();
  ctx.moveTo(0, 38);
  ctx.bezierCurveTo(-22, 30, -33, 6, -33, -10);
  ctx.bezierCurveTo(-33, -30, -18, -40, 0, -40);
  ctx.bezierCurveTo(18, -40, 33, -30, 33, -10);
  ctx.bezierCurveTo(33, 6, 22, 30, 0, 38);
  ctx.fill();
  ctx.fillStyle = COR.verde;
  for (const lado of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(lado * 14, -2, 12, 6.5, lado * 0.55, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// Bolinha de vidro com aro de metal. cores: [brilho, meio, borda]
function bolinha(ctx, x, y, [claro, meio, escuro]) {
  // Aro de metal
  const aro = ctx.createLinearGradient(x - 70, y - 70, x + 70, y + 70);
  aro.addColorStop(0, "#FFFFFF"); aro.addColorStop(0.35, "#C9CCD1"); aro.addColorStop(0.6, "#7D828A"); aro.addColorStop(1, "#E9EBEE");
  ctx.fillStyle = aro;
  ctx.beginPath(); ctx.arc(x, y, 70, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath(); ctx.arc(x, y, 60, 0, Math.PI * 2); ctx.fill();
  // Vidro
  const vidro = ctx.createRadialGradient(x - 18, y - 22, 6, x, y, 58);
  vidro.addColorStop(0, claro); vidro.addColorStop(0.45, meio); vidro.addColorStop(1, escuro);
  ctx.fillStyle = vidro;
  ctx.beginPath(); ctx.arc(x, y, 57, 0, Math.PI * 2); ctx.fill();
  // Reflexo de cima
  const ref = ctx.createLinearGradient(0, y - 52, 0, y - 10);
  ref.addColorStop(0, "rgba(255,255,255,0.85)"); ref.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = ref;
  ctx.beginPath(); ctx.ellipse(x - 4, y - 30, 36, 20, -0.15, 0, Math.PI * 2); ctx.fill();
  // Luz de baixo
  const luz = ctx.createRadialGradient(x, y + 40, 2, x, y + 40, 30);
  luz.addColorStop(0, "rgba(255,255,255,0.35)"); luz.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = luz;
  ctx.beginPath(); ctx.arc(x, y + 40, 30, 0, Math.PI * 2); ctx.fill();
}

// Texto centralizado em (x, y), diminuindo se passar de "max" de largura
function texto(ctx, t, x, y, tam, cor, max) {
  ctx.font = fonte(tam);
  ctx.letterSpacing = `${Math.round(tam * 0.04)}px`;
  let w = ctx.measureText(t).width;
  if (w > max) { tam = Math.floor(tam * max / w); ctx.font = fonte(tam); }
  ctx.letterSpacing = `${Math.round(tam * 0.04)}px`;        // um pouco de espaço entre as letras, como na arte
  const m = ctx.measureText(t);
  ctx.fillStyle = cor;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(t, x + parseFloat(ctx.letterSpacing) / 2, y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  ctx.letterSpacing = "0px";
}

// tamanho: largura do placar em relação à largura do vídeo (0.2 = 20%). Fica no alto, no meio.
function preparar(W, H, tamanho) {
  const chave = `${W}x${H}x${tamanho}`;
  if (cache.has(chave)) return cache.get(chave);
  const k = (W * tamanho) / CAIXA.w;
  const margem = 30;                                   // espaço para a sombra
  const img = createCanvas(Math.ceil((CAIXA.w + 2 * margem) * k), Math.ceil((CAIXA.h + 2 * margem) * k));
  const c = img.getContext("2d");
  c.scale(k, k);
  c.translate(margem - CAIXA.x, margem - CAIXA.y);
  desenharFundo(c);
  const pronto = { img, k, margem, ox: Math.round(W / 2 - (MEIO - CAIXA.x + margem) * k), oy: Math.round(H * 0.012 - margem * k) };
  cache.set(chave, pronto);
  return pronto;
}

// ---------- Animação do gol ----------
const COR_TIME = { 1: [242, 27, 27], 2: [29, 116, 240] };
const limitar = (x) => Math.min(1, Math.max(0, x));
const suave = (x) => 1 - Math.pow(1 - limitar(x), 3);
const mola = (x) => { x = limitar(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const DURA = 2.6;                                     // segundos de animação depois do gol

// Brilho pulsando em volta da bolinha do time que marcou
function brilhoBolinha(ctx, time, t) {
  const x = time === 2 ? 1480 : 190, [r, g, b] = COR_TIME[time];
  const forca = (0.55 + 0.45 * Math.cos(t * Math.PI * 2 * 1.6)) * (1 - suave((t - 1.6) / (DURA - 1.6)));
  const raio = 95 + 18 * Math.sin(t * Math.PI * 2 * 1.6);
  const grad = ctx.createRadialGradient(x, 321, 55, x, 321, raio);
  grad.addColorStop(0, `rgba(${r},${g},${b},${0.9 * forca})`);
  grad.addColorStop(0.5, `rgba(${r},${g},${b},${0.35 * forca})`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.arc(x, 321, raio, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Uma faixa de luz atravessa a faixa creme do time que marcou
function brilhoFaixa(ctx, time, t) {
  const e = (t - 0.15) / 0.7;
  if (e <= 0 || e >= 1) return;
  const x0 = time === 2 ? 1006 : 296, x1 = time === 2 ? 1374 : 664;
  ctx.save();
  ctx.beginPath(); ctx.rect(x0, 243, x1 - x0, 165); ctx.clip();
  const bx = x0 - 120 + (x1 - x0 + 240) * suave(e);
  const g = ctx.createLinearGradient(bx - 70, 0, bx + 70, 0);
  g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, "rgba(255,255,255,0.85)"); g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.transform(1, 0, -0.35, 1, 0, 0);                  // faixa inclinada
  ctx.fillRect(bx - 70 + 0.35 * 243, 243, 140 + 0.35 * 165, 165);
  ctx.restore();
}

// Placar "r-b" com cada número desenhado separado: o do time que marcou sobe e entra o novo
function numerosDoPlacar(ctx, gs, gol) {
  const partes = [String(gs.redScore), "-", String(gs.blueScore)];
  let tam = 132;
  const medir = () => {
    ctx.font = fonte(tam); ctx.letterSpacing = `${Math.round(tam * 0.04)}px`;
    return partes.map((p) => ctx.measureText(p).width);
  };
  let ws = medir(), total = ws.reduce((a, b) => a + b, 0);
  if (total > 300) { tam = Math.floor(tam * 300 / total); ws = medir(); total = ws.reduce((a, b) => a + b, 0); }
  const m = ctx.measureText("0");
  const base = 324 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  const alturaCaixa = 157;
  ctx.save();
  ctx.beginPath(); ctx.rect(663, 243, 344, alturaCaixa); ctx.clip();
  ctx.fillStyle = COR.amarelo; ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
  let x = MEIO - total / 2;
  partes.forEach((p, i) => {
    const muda = gol && gol.t < 0.9 && ((gol.time === 1 && i === 0) || (gol.time === 2 && i === 2));
    if (!muda) { ctx.fillText(p, x, base); x += ws[i]; return; }
    const e = mola((gol.t - 0.1) / 0.55);                // 0 -> 1, passando um pouco do ponto (mola)
    const antes = String(gol.antes[i === 0 ? 0 : 1]);
    const sobe = alturaCaixa * e;
    ctx.globalAlpha = 1 - limitar(e);
    ctx.fillText(antes, x + (ws[i] - ctx.measureText(antes).width) / 2, base - sobe);
    ctx.globalAlpha = 1;
    ctx.fillText(p, x, base + alturaCaixa - sobe);
    x += ws[i];
  });
  ctx.restore();
  ctx.letterSpacing = "0px";
}

// Nome do time. No gol (t = segundos desde o gol), o do time que marcou ganha vida: as letras pulam uma
// depois da outra (duas ondas), ficam na cor do time com um brilho em volta e voltam ao normal.
const VINHO = [102, 12, 61];
const medidasDosTimes = new WeakMap();
function nomeDoTime(ctx, nome, x, t, time) {
  const tam = 124, espaco = Math.round(tam * 0.04);
  ctx.save();
  ctx.font = fonte(tam);
  ctx.letterSpacing = "0px";
  ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
  let medidas = medidasDosTimes.get(ctx);
  if (!medidas) {
    medidas = new Map();
    medidasDosTimes.set(ctx, medidas);
  }
  let layout = medidas.get(nome);
  if (!layout) {
    const larg = [...nome].map((c) => ctx.measureText(c).width);
    const total = larg.reduce((a, b) => a + b, 0) + espaco * (nome.length - 1);
    const m = ctx.measureText("R");
    layout = { larg, total, base: 325 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2 };
    medidas.set(nome, layout);
  }
  const { larg, total, base } = layout;
  // Cor e brilho: vinho -> cor do time -> vinho
  let mistura = 0;
  if (t != null) mistura = t < 0.2 ? suave(t / 0.2) : t < 1.6 ? 1 : 1 - suave((t - 1.6) / 0.6);
  const [r, g, b] = COR_TIME[time];
  const cor = VINHO.map((v, i) => Math.round(v + ([r, g, b][i] - v) * mistura));
  ctx.fillStyle = `rgb(${cor.join(",")})`;
  if (mistura > 0) { ctx.shadowColor = `rgba(${r},${g},${b},${0.8 * mistura})`; ctx.shadowBlur = 26 * mistura; }
  let cx = x - total / 2;
  [...nome].forEach((c, i) => {
    let dy = 0, esc = 1;
    if (t != null) {
      for (const [ini, alt] of [[0.2, 34], [1.0, 20]]) {          // duas ondas, a segunda mais baixa
        const l = (t - ini - i * 0.07) / 0.42;
        if (l > 0 && l < 1) { const s = Math.sin(Math.PI * l); dy -= alt * s; esc += 0.18 * s * (alt / 34); }
      }
    }
    ctx.save();
    ctx.translate(cx + larg[i] / 2, base);
    ctx.scale(esc, esc);
    ctx.fillText(c, -larg[i] / 2, dy / esc);
    ctx.restore();
    cx += larg[i] + espaco;
  });
  ctx.restore();
}

// gs: o estado do jogo; relogio: o texto do relógio ("12:34");
// gol (opcional): { time (1 red, 2 blue), t (segundos desde o gol), antes: [red, blue] (placar antes do gol) }
function desenharPlacar(ctx, gs, relogio, tamanho = 0.2, gol = null) {
  if (!gs) return;
  if (gol && (gol.t < 0 || gol.t > DURA)) gol = null;
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const p = preparar(W, H, tamanho);
  ctx.save();
  ctx.resetTransform();
  if (gol && gol.t < 0.4) {                             // o placar inteiro dá um pulinho
    const b = 1 + 0.08 * Math.sin(Math.PI * gol.t / 0.4);
    const cx = p.ox + p.margem * p.k, cy = p.oy + p.margem * p.k;
    ctx.translate(cx, cy); ctx.scale(b, b); ctx.translate(-cx, -cy);
  }
  ctx.drawImage(p.img, p.ox, p.oy);
  // Coordenadas da prancheta -> vídeo
  ctx.translate(p.ox + (p.margem - CAIXA.x) * p.k, p.oy + (p.margem - CAIXA.y) * p.k);
  ctx.scale(p.k, p.k);
  if (gol) {
    const [r, g, b] = COR_TIME[gol.time] || [255, 255, 255];
    const pisca = 0.75 * (1 - suave(gol.t / 0.7));      // o quadro do placar pisca na cor do time
    if (pisca > 0) { ctx.fillStyle = `rgba(${r},${g},${b},${pisca})`; ctx.fillRect(663, 243, 344, 157); }
    brilhoFaixa(ctx, gol.time, gol.t);
    brilhoBolinha(ctx, gol.time, gol.t);
  }
  nomeDoTime(ctx, "RED", 470, gol && gol.time === 1 ? gol.t : null, 1);
  nomeDoTime(ctx, "BLUE", 1200, gol && gol.time === 2 ? gol.t : null, 2);
  numerosDoPlacar(ctx, gs, gol);
  texto(ctx, relogio, MEIO, 458, 104, COR.vinho, 310);
  ctx.restore();
}

module.exports = { desenharPlacar, bolinha, fonte, COR, COR_TIME };
