// Faixa de GOL (embaixo do vídeo), minimalista: um cartão verde liso com a bolinha do autor do gol
// (uniforme e avatar que ele usava) na ponta, "GOL" + nome, a assistência embaixo e, à direita, placar e tempo.
//
// Medidas numa prancheta onde o cartão tem 100 de altura; tudo é escalado para o vídeo.
// A animação usa t = segundos desde o gol.
const { fonte, COR } = require("./placar");

const A = 100;                                       // altura do cartão na prancheta
const limitar = (x) => Math.min(1, Math.max(0, x));
const suave = (x) => 1 - Math.pow(1 - limitar(x), 3);
const mola = (x) => { x = limitar(x); const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const corHax = (n) => "#" + ((n >>> 0) & 0xffffff).toString(16).padStart(6, "0");
const UNIFORME_PADRAO = { 1: { inner: [0xE56E56], angle: 0, text: 0xFFFFFF }, 2: { inner: [0x5689E5], angle: 0, text: 0xFFFFFF } };
const NOME_TIME = { 1: "RED", 2: "BLUE" };
const COR_TIME_CSS = { 1: "#E5413A", 2: "#2F7DE1" };
// Cores do cartão: "claro" (branco, padrão) ou "escuro" (verde)
const TEMAS = {
  escuro: { fundo: COR.verde, gol: COR.amarelo, nome: [243, 238, 230], apoio: "rgba(243,238,230,0.62)",
    placar: COR.amarelo, divisoria: "rgba(243,238,230,0.18)", luz: [255, 255, 255, 0.22] },
  claro: { fundo: "#FFFFFF", gol: COR.vinho, nome: [14, 74, 67], apoio: "rgba(14,74,67,0.62)",
    placar: COR.vinho, divisoria: "rgba(14,74,67,0.2)", luz: [252, 197, 54, 0.4] },
};

// Guarda como o autor do gol estava na hora do gol: uniforme do time e avatar.
// estado: o estado da sala na rec (leitor.state). Sem autor (ou sem achar), fica só o uniforme do time.
function fotoDoJogador(estado, nome, time) {
  const jogadores = (estado && estado.players) || [];
  const p = nome != null && (jogadores.find((j) => j.name === nome && j.team && j.team.id) || jogadores.find((j) => j.name === nome));
  const idTime = p && p.team && p.team.id ? p.team.id : time;
  const cores = (estado && estado.teamColors && estado.teamColors[idTime]) || UNIFORME_PADRAO[idTime] || UNIFORME_PADRAO[1];
  let avatar = p ? p.avatar : null;                  // o avatar que o próprio jogador escolheu
  if (!avatar && p) avatar = [...p.name.replace(/\s+/g, "")].slice(0, 2).join("").toUpperCase();
  return { inner: [...(cores.inner || [])], angle: cores.angle || 0, text: cores.text ?? 0xFFFFFF, avatar: avatar || "", time: idTime };
}

// Texto numa linha: mede, diminui até caber em "max" (e corta com "…" se nem assim couber)
function preparoTexto(ctx, txt, tam, max, minimo) {
  const ajustar = () => { ctx.font = fonte(tam); ctx.letterSpacing = `${Math.round(tam * 0.04)}px`; return ctx.measureText(txt).width; };
  let w = ajustar();
  while (w > max && tam > minimo) { tam--; w = ajustar(); }
  while (w > max && txt.length > 1) { txt = txt.slice(0, -2) + "…"; w = ajustar(); }
  return { txt, tam, w };
}
function escrever(ctx, p, x, y, cor, alinhar = "left") {
  ctx.font = fonte(p.tam); ctx.letterSpacing = `${Math.round(p.tam * 0.04)}px`;
  ctx.fillStyle = cor; ctx.textAlign = alinhar; ctx.textBaseline = "middle";
  ctx.fillText(p.txt, x, y);
}

// Bolinha do jogador, lisa, como no jogo (listras do uniforme, avatar e borda preta) com um aro creme
function discoDoJogador(ctx, r, j) {
  ctx.fillStyle = COR.creme;
  ctx.beginPath(); ctx.arc(0, 0, r * 1.08, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.clip();
  ctx.save();
  ctx.rotate(Math.PI * j.angle / 128);
  const cores = j.inner.length ? j.inner : [0x888888], passo = (2 * r) / cores.length;
  cores.forEach((c, i) => { ctx.fillStyle = corHax(c); ctx.fillRect(-r + i * passo, -r, passo + 2, 2 * r); });
  ctx.restore();
  if (j.avatar) {
    const fam = (tam) => `900 ${tam}px "Arial Black", "Arial Bold", Gadget, "Liberation Sans", sans-serif`;
    let tam = r * 1.06;
    ctx.font = fam(tam);
    ctx.letterSpacing = "0px";
    const w = ctx.measureText(j.avatar).width;
    if (w > r * 1.7) { tam *= (r * 1.7) / w; ctx.font = fam(tam); }
    ctx.fillStyle = corHax(j.text); ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.fillText(j.avatar, 0, tam * 0.354);
  }
  ctx.restore();
  ctx.strokeStyle = "#000"; ctx.lineWidth = r * 0.07;
  ctx.beginPath(); ctx.arc(0, 0, r - ctx.lineWidth / 2, 0, Math.PI * 2); ctx.stroke();
}

// Cada contexto guarda apenas o layout do lance atual. A escala muda com a resolução.
const layoutDaFaixa = new WeakMap();
function prepararTextos(ctx, info, time, escala) {
  const anterior = layoutDaFaixa.get(ctx);
  if (anterior && anterior.info === info && anterior.escala === escala) return anterior;

  const nome = (info.autor || `gol do ${NOME_TIME[time]}`).toUpperCase();
  const sub = (info.contra ? "gol contra" : info.assist ? `assist. ${info.assist}` : "").toUpperCase();
  const [r, b] = String(info.placar || "").split(/\s*x\s*/);
  const quando = String(info.quando || "").toUpperCase();
  const gol = preparoTexto(ctx, "GOL", 46, 200, 46);
  const pNome = preparoTexto(ctx, nome, 46, 560, 30);
  const pSub = sub ? preparoTexto(ctx, sub, 27, 640, 20) : null;
  const pPlacar = info.placar ? preparoTexto(ctx, `${r} - ${b}`, 46, 200, 30) : null;
  const pQuando = quando ? preparoTexto(ctx, quando, 27, 260, 20) : null;
  const layout = { info, escala, r, b, gol, pNome, pSub, pPlacar, pQuando };
  layoutDaFaixa.set(ctx, layout);
  return layout;
}

// info: { time, autor, assist, contra, placar ("2 x 1"), quando ("1º tempo 12:34") }; t = segundos desde o gol;
// jogador: fotoDoJogador(...); tamanho: 1 = padrão (o cartão tem 8,5% da altura do vídeo); tema: "claro" (padrão) ou "escuro"
function desenharFaixa(ctx, info, t, jogador, tamanho = 1, tema = "claro") {
  const T = TEMAS[tema] || TEMAS.claro;
  if (t < 0) return;
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const k = (H * 0.085 * tamanho) / A;
  const time = info.time === 2 ? 2 : 1;
  const j = jogador || fotoDoJogador(null, null, time);

  ctx.save();
  ctx.resetTransform();
  ctx.scale(k, k);

  const { r, b, gol, pNome, pSub, pPlacar, pQuando } = prepararTextos(ctx, info, time, k);

  const ESQ = 132;                                   // onde começa o texto (depois da bolinha)
  const largEsq = Math.max(gol.w + 16 + pNome.w, pSub ? pSub.w : 0);
  const largDir = Math.max(pPlacar ? pPlacar.w : 0, pQuando ? pQuando.w : 0);
  const largura = ESQ + largEsq + (largDir ? 46 + largDir : 0) + 36;
  const x0 = (W / k - largura) / 2, y0 = (H - H * 0.04) / k - A;
  const temLinha2 = !!(pSub || pQuando);
  const linha1 = temLinha2 ? 38 : A / 2, linha2 = 71;

  const cor = COR_TIME_RGB[time];
  const rgba = (a) => `rgba(${cor[0]},${cor[1]},${cor[2]},${a})`;

  // 1) O cartão sobe e abre para a direita a partir da bolinha (passa um pouco e volta: mola)
  const entra = suave(t / 0.3);
  const abre = mola((t - 0.05) / 0.45);
  const largAberta = Math.max(0, (largura - 40) * abre);
  ctx.translate(x0, y0 + 24 * (1 - entra));
  ctx.globalAlpha = entra;
  const forma = () => { ctx.beginPath(); ctx.roundRect(40, 0, Math.max(28, largAberta), A, 14); };

  ctx.fillStyle = T.fundo; forma(); ctx.fill();
  ctx.save();
  forma(); ctx.clip();
  // Clarão na cor do time, que se apaga e vira o verde
  const clarao = 1 - suave((t - 0.1) / 0.55);
  if (clarao > 0) { ctx.fillStyle = rgba(0.95 * clarao); ctx.fillRect(40, 0, largura, A); }
  // Fiozinho do time: corre da esquerda para a direita
  ctx.fillStyle = COR_TIME_CSS[time];
  ctx.fillRect(40, A - 5, (largura - 40) * suave((t - 0.3) / 0.5), 5);

  // 2) "GOL": cada letra estoura; depois, de tempos em tempos, as letras pulam em onda
  const ciclo = t > 1.8 ? (t - 1.8) % 2.8 : -1;
  letrasAnim(ctx, gol, ESQ, linha1, T.gol, (i) => {
    const e = (t - 0.28 - i * 0.07) / 0.32;
    return { alfa: e * 3, esc: e < 1 ? 0.2 + 0.8 * mola(e) : 1 + 0.12 * onda(ciclo, i, 0.08), dy: -9 * onda(ciclo, i, 0.08) };
  });
  // 3) Nome: as letras sobem uma a uma; depois o nome pisca na cor do time e volta à cor normal
  const tingido = t < 0.95 ? 0 : t < 1.15 ? suave((t - 0.95) / 0.2) : 1 - suave((t - 1.6) / 0.6);
  const corNome = misturar(T.nome, cor, 0.75 * tingido);
  letrasAnim(ctx, pNome, ESQ + gol.w + 16, linha1, corNome, (i) => {
    const e = (t - 0.42 - i * 0.03) / 0.35;
    return { alfa: e * 2.5, dy: 40 * (1 - mola(e)) - 7 * onda(t - 0.95, i, 0.03) };
  });
  // Assistência: entra deslizando
  if (pSub) {
    const e = suave((t - 0.75) / 0.4);
    ctx.save(); ctx.globalAlpha *= e;
    escrever(ctx, pSub, ESQ - 30 * (1 - e), linha2, T.apoio);
    ctx.restore();
  }
  // 4) Direita: o fio cresce, o número do time que marcou vira (o antigo sobe, o novo entra) e o tempo aparece
  if (largDir) {
    const xd = largura - 36;
    const fio = suave((t - 0.5) / 0.3);
    ctx.fillStyle = T.divisoria;
    ctx.fillRect(xd - largDir - 24, A / 2 - (A / 2 - 22) * fio, 2, (A - 44) * fio);
    if (pPlacar) placarVirando(ctx, pPlacar, r, b, time, T.placar, xd, pQuando ? linha1 : A / 2, t);
    if (pQuando) {
      const e = suave((t - 0.85) / 0.35);
      ctx.save(); ctx.globalAlpha *= e;
      escrever(ctx, pQuando, xd + 20 * (1 - e), linha2, T.apoio, "right");
      ctx.restore();
    }
  }
  // 5) Faixa de luz atravessando o cartão (no gol e depois a cada 3,5 s)
  const luz = t > 0.9 ? ((t - 0.9) % 3.5) / 0.7 : -1;
  if (luz > 0 && luz < 1) {
    const bx = 40 - 120 + (largura + 160) * suave(luz);
    ctx.save();
    ctx.transform(1, 0, -0.45, 1, 0, 0);
    const g = ctx.createLinearGradient(bx - 60, 0, bx + 60, 0);
    const [lr, lg, lb, la] = T.luz;
    g.addColorStop(0, `rgba(${lr},${lg},${lb},0)`); g.addColorStop(0.5, `rgba(${lr},${lg},${lb},${la})`); g.addColorStop(1, `rgba(${lr},${lg},${lb},0)`);
    ctx.fillStyle = g; ctx.fillRect(bx - 60, 0, 120 + A, A);
    ctx.restore();
  }
  ctx.restore();

  // 6) Bolinha do autor: cai girando, bate (amassa um pouco), solta uma onda na cor do time e fica
  //    inclinada, balançando de leve
  const e = t / 0.5;
  const cx = 58, cyFinal = A / 2 - 4;
  const cai = mola(e);
  const cy = cyFinal - (1 - cai) * 260 + (e >= 1 ? Math.sin((t - 0.5) * 2.6) * 2.5 : 0);
  const ang = -0.14 - (1 - suave(e)) * Math.PI * 2 + (e >= 1 ? Math.sin((t - 0.5) * 1.9) * 0.05 : 0);
  const bate = limitar((t - 0.42) / 0.3);
  const amassa = bate > 0 && bate < 1 ? Math.sin(Math.PI * bate) * 0.12 : 0;
  // Ondas: uma quando a bolinha bate e uma menor a cada 2,8 s
  for (const [ini, forca] of [[0.42, 1], ...(t > 1.8 ? [[1.8 + Math.floor((t - 1.8) / 2.8) * 2.8, 0.6]] : [])]) {
    const o = (t - ini) / 0.7;
    if (o <= 0 || o >= 1) continue;
    ctx.save();
    ctx.globalAlpha = entra;
    ctx.strokeStyle = rgba(0.9 * forca * (1 - o)); ctx.lineWidth = 8 * (1 - o) + 1;
    ctx.beginPath(); ctx.arc(cx, cyFinal, 66 + 70 * suave(o) * forca, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  ctx.globalAlpha = Math.min(entra, limitar(e * 4));
  ctx.translate(cx, cy); ctx.scale(1 + amassa, 1 - amassa); ctx.rotate(ang);
  discoDoJogador(ctx, 60, j);
  ctx.restore();
  ctx.letterSpacing = "0px";
}

const COR_TIME_RGB = { 1: [229, 65, 58], 2: [47, 125, 225] };
const misturar = (a, b, m) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * m)).join(",")})`;
// Pulinho (0..1..0) de uma letra numa onda que começa em t = 0 e anda "passo" segundos por letra
const onda = (t, i, passo, dura = 0.36) => { const l = (t - i * passo) / dura; return l > 0 && l < 1 ? Math.sin(Math.PI * l) : 0; };

// Texto letra por letra (mesmo tamanho e espaçamento do "escrever"). anim(i) -> { dy, esc, alfa }
function letrasAnim(ctx, p, x, y, cor, anim) {
  ctx.font = fonte(p.tam); ctx.letterSpacing = "0px";
  ctx.fillStyle = cor; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const esp = Math.round(p.tam * 0.04);
  let cx = x;
  if (!p.letras) p.letras = Array.from(p.txt, (c) => ({ c, w: ctx.measureText(c).width }));
  for (let i = 0; i < p.letras.length; i++) {
    const { c, w } = p.letras[i];
    const a = anim(i);
    if (a.alfa > 0) {
      ctx.save();
      ctx.globalAlpha *= limitar(a.alfa);
      ctx.translate(cx + w / 2, y + (a.dy || 0)); ctx.scale(a.esc ?? 1, a.esc ?? 1);
      ctx.fillText(c, 0, 0);
      ctx.restore();
    }
    cx += w + esp;
  }
}

// "r - b" alinhado à direita em xd; o número do time que marcou vira: o antigo sobe e some, o novo entra de baixo
function placarVirando(ctx, p, r, b, time, corPlacar, xd, y, t) {
  ctx.font = fonte(p.tam); ctx.letterSpacing = `${Math.round(p.tam * 0.04)}px`;
  const partes = [String(r), " - ", String(b)];
  const ws = partes.map((x) => ctx.measureText(x).width);
  let x = xd - ws.reduce((a, c) => a + c, 0);
  const e = mola((t - 0.6) / 0.45);
  ctx.fillStyle = corPlacar; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.save();
  ctx.beginPath(); ctx.rect(x - 20, y - 30, xd - x + 40, 60); ctx.clip();   // só a linha do placar
  partes.forEach((txt, i) => {
    const vira = (time === 1 && i === 0) || (time === 2 && i === 2);
    const n = Number(txt);
    if (!vira || !Number.isFinite(n) || n < 1) { ctx.fillText(txt, x, y); x += ws[i]; return; }
    const antes = String(n - 1), sobe = 60 * e;
    ctx.save(); ctx.globalAlpha *= 1 - limitar(e);
    ctx.fillText(antes, x + (ws[i] - ctx.measureText(antes).width) / 2, y - sobe);
    ctx.restore();
    const pulo = 1 + 0.3 * Math.sin(Math.PI * limitar((t - 0.95) / 0.35));
    ctx.save(); ctx.translate(x + ws[i] / 2, y + 60 - sobe); ctx.scale(pulo, pulo);
    ctx.fillText(txt, -ws[i] / 2, 0);
    ctx.restore();
    x += ws[i];
  });
  ctx.restore();
}

module.exports = { desenharFaixa, fotoDoJogador };
