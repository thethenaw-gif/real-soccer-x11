// Junta os pedaços de rec que a sala manda (um a cada gol) num replay só.
//
// A sala não consegue pegar a rec no meio da partida sem parar a gravação. Então, uns segundos depois de
// cada gol, ela para, manda o pedaço e volta a gravar na hora. Cada pedaço novo começa com uma "foto" do
// jogo naquele instante (posições, placar, relógio) e depois só tem as ações dos jogadores.
// Juntar = pegar o primeiro pedaço e emendar as ações dos outros, com o número do frame deslocado.
//
// Conferência: depois de juntar, o bot roda o replay montado até cada emenda e compara com a "foto" do
// começo do pedaço seguinte. Se algo não bater (o corte perdeu um frame, faltou um pedaço...), não posta
// um replay errado: devolve ok = false e quem chamou usa os pedaços separados.
const { API } = require("./renderizador");

// Os nomes dos campos do ReplayData vêm embaralhados no node-haxball: acha cada um pelo conteúdo
function campos(d) {
  const k = {};
  for (const [nome, v] of Object.entries(d)) {
    if (Array.isArray(v)) {
      if (v.length && v[0] && v[0].teamId !== undefined) k.gols = nome;
      else if (v.length) k.eventos = nome;
      else if (!k.gols) k.gols = nome;
    } else if (typeof v === "number") {
      if (v === 3 && !k.versao) k.versao = nome; else k.total = nome;
    } else if (v && typeof v === "object") k.sala = nome;
  }
  if (!k.eventos || !k.gols || !k.total) throw new Error("formato de replay desconhecido");
  return k;
}

// Roda um replay até os frames pedidos (em ordem) e devolve o estado do jogo em cada um
function estados(bytes, frames) {
  const fila = [];
  let chegou = false;
  const leitor = API.Replay.read(bytes, {}, {
    requestAnimationFrame: (f) => { fila.push(f); return fila.length; },
    cancelAnimationFrame: () => {},
  });
  leitor.onDestinationTimeReached = () => { chegou = true; };
  const saida = [];
  try {
    for (const f of frames) {
      chegou = false;
      leitor.setCurrentFrameNo(f);
      let voltas = 0;
      while (!chegou && fila.length && voltas++ < 1e7) fila.shift()(0);
      saida.push(foto(leitor.state));
    }
  } finally {
    try { leitor.destroy(); } catch (e) { /* já fechado */ }
  }
  return saida;
}

function foto(st) {
  const gs = st && st.gameState;
  const jogadores = (st && st.players ? st.players : []).map((p) => `${p.id}:${p.team ? p.team.id : 0}`).sort().join(",");
  if (!gs) return { jogo: false, jogadores };
  return {
    jogo: true, jogadores,
    placar: [gs.redScore, gs.blueScore], tempo: gs.timeElapsed,
    discos: gs.physicsState.discs.map((d) => [d.pos.x, d.pos.y, d.speed.x, d.speed.y]),
  };
}

function iguais(a, b) {
  if (a.jogo !== b.jogo || a.jogadores !== b.jogadores) return "jogadores ou jogo diferentes";
  if (!a.jogo) return null;
  if (a.placar[0] !== b.placar[0] || a.placar[1] !== b.placar[1]) return "placar diferente";
  if (Math.abs(a.tempo - b.tempo) > 1e-6) return "relógio diferente";
  if (a.discos.length !== b.discos.length) return "número de discos diferente";
  for (let i = 0; i < a.discos.length; i++) {
    for (let j = 0; j < 4; j++) if (Math.abs(a.discos[i][j] - b.discos[i][j]) > 1e-6) return `disco ${i} em outra posição`;
  }
  return null;
}

// Monta um replay com os pedaços dados. extras[i] = frames vazios antes do pedaço i+1 (compensa frames perdidos no corte)
function montar(pedacos, extras) {
  const datas = pedacos.map((b) => API.Replay.readAll(b));
  const k = campos(datas[0]);
  const base = datas[0], eventos = [], gols = [], emendas = [];
  let desloca = 0;
  datas.forEach((d, i) => {
    if (i) { desloca += extras[i - 1] || 0; emendas.push(desloca); }
    for (const e of d[k.eventos]) { e.frameNo += desloca; eventos.push(e); }
    for (const g of d[k.gols]) gols.push({ ...g, frameNo: g.frameNo + desloca });
    desloca += d[k.total];
  });
  base[k.eventos] = eventos;
  base[k.gols] = gols;
  base[k.total] = desloca;
  return { bytes: API.Replay.writeAll(base), emendas };
}

// Confere a emenda entre dois pedaços seguidos: roda o primeiro (com as ações do segundo emendadas) até o
// ponto da emenda e compara com a "foto" do começo do segundo. Basta conferir de dois em dois: se cada
// emenda bate, o replay inteiro bate.
function confere(a, b, extra) {
  const { bytes, emendas } = montar([a, b], [extra]);
  const [noJunto] = estados(bytes, emendas);
  const [noPedaco] = estados(b, [0]);
  return iguais(noJunto, noPedaco);
}

// pedacos: lista de Uint8Array (em ordem). Devolve { ok, bytes, motivo }
function juntar(pedacos) {
  if (pedacos.length === 1) return { ok: true, bytes: pedacos[0] };
  const extras = [];
  for (let i = 0; i + 1 < pedacos.length; i++) {
    let erro = null, achou = false;
    for (const extra of [0, 1, 2, 3]) {       // o normal é 0; 1 a 3 = o corte perdeu esses frames
      const e = confere(pedacos[i], pedacos[i + 1], extra);
      if (!e) { extras.push(extra); achou = true; break; }
      if (extra === 0) erro = e;
    }
    if (!achou) return { ok: false, bytes: null, motivo: `emenda ${i + 1} não bate (${erro})` };
  }
  return { ok: true, bytes: montar(pedacos, extras).bytes, extras };
}

module.exports = { juntar };
