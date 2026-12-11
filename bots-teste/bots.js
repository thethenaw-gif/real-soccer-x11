// Bots de TESTE para a sala x11: entram na sala, e quando você coloca eles num time,
// correm, tocam e chutam sozinhos. Só para testar a sala; feche (Ctrl+C) quando terminar.
//
// Como usar (no seu PC, com Node.js instalado):
//   npm install
//   node bots.js <link ou código da sala> <senha> <quantidade>
// Exemplo:
//   node bots.js https://www.haxball.com/play?c=CODIGO_DA_SALA senha 20

const MAIN = require.main === module;
const { Room, Utils } = MAIN ? require("node-haxball")() : {};

const arg = process.argv[2] || "";
const ROOM_ID = (arg.match(/[?&]c=([\w-]+)/) || [null, arg])[1];
const PASSWORD = process.argv[3] && process.argv[3] !== "-" ? process.argv[3] : undefined;
const COUNT = Math.min(parseInt(process.argv[4], 10) || 20, 24);
const JOIN_EVERY_MS = 4000;      // um bot a cada 4 s (entrar todos de uma vez derruba a conexão)
const MAX_TRIES = 4;             // se não conseguir entrar, tenta de novo até 4 vezes

if (MAIN && !ROOM_ID) {
  console.log("Uso: node bots.js <link da sala> <senha ou -> <quantidade>");
  process.exit(1);
}

// ---------- Cérebro do bot ----------
// Posições base (formação 4-4-2), em fração do campo, para quem ataca para a direita (+x)
const FORMATION = [
  [-0.55, -0.45], [-0.6, -0.15], [-0.6, 0.15], [-0.55, 0.45],     // defesa
  [-0.15, -0.5], [-0.2, -0.15], [-0.2, 0.15], [-0.15, 0.5],       // meio
  [0.25, -0.2], [0.25, 0.2],                                        // ataque
];
const dirTo = (v, dead) => (v > dead ? 1 : v < -dead ? -1 : 0);
// Teclas do Haxball: cima 1, baixo 2, esquerda 4, direita 8, chute 16
const keys = (dx, dy, kick) => (dy < 0 ? 1 : 0) | (dy > 0 ? 2 : 0) | (dx < 0 ? 4 : 0) | (dx > 0 ? 8 : 0) | (kick ? 16 : 0);

// Decide as teclas de um bot. me: disco do bot, ball: disco da bola, side: +1 ataca para a direita
function decide(me, ball, side, role, field, isChaser) {
  const goalX = side * field.w;
  if (role === "gk") {                                   // goleiro: fica na frente do gol seguindo a bola
    const tx = -side * (field.w - 60), ty = Math.max(-field.goal, Math.min(field.goal, ball.pos.y * 0.5));
    const near = Math.hypot(ball.pos.x - me.pos.x, ball.pos.y - me.pos.y) < me.radius + ball.radius + 6;
    return keys(dirTo(tx - me.pos.x, 8), dirTo(ty - me.pos.y, 8), near);
  }
  if (isChaser) {
    // Ponto atrás da bola, alinhado com o gol adversário (com um pouco de variação)
    // Bola na linha lateral (lateral): joga para dentro do campo, e não para o gol
    const onLine = Math.abs(ball.pos.y) > field.h - 40;
    const ax = onLine ? side * 250 : goalX - ball.pos.x;
    const ay = onLine ? -Math.sign(ball.pos.y) * 400 : (Math.random() - 0.5) * 200 - ball.pos.y;
    const len = Math.hypot(ax, ay) || 1;
    const ux = ax / len, uy = ay / len;
    const reach = me.radius + ball.radius;
    const bx = ball.pos.x - ux * (reach + 4), by = ball.pos.y - uy * (reach + 4);
    const dBall = Math.hypot(ball.pos.x - me.pos.x, ball.pos.y - me.pos.y);
    const behind = (me.pos.x - ball.pos.x) * ux + (me.pos.y - ball.pos.y) * uy < 0;   // está atrás da bola
    const tx = behind && dBall < reach + 25 ? ball.pos.x : bx;
    const ty = behind && dBall < reach + 25 ? ball.pos.y : by;
    const kick = behind && dBall < reach + 5;
    return keys(dirTo(tx - me.pos.x, 3), dirTo(ty - me.pos.y, 3), kick);
  }
  // Os outros: voltam para a posição da formação, puxando um pouco para o lado da bola
  const [fx, fy] = FORMATION[role % FORMATION.length];
  const tx = side * fx * field.w + ball.pos.x * 0.35, ty = fy * field.h + ball.pos.y * 0.25;
  return keys(dirTo(tx - me.pos.x, 25), dirTo(ty - me.pos.y, 25), false);
}

// Um "cérebro" por time: decide quem é o goleiro, quem vai na bola (os 2 mais perto) e a posição de cada um
function teamPlan(players, ball, teamId) {
  // Só os bots (pelo nome): gente de verdade no time joga por conta própria
  const mine = players.filter((p) => p.team && p.team.id === teamId && p.disc && p.name.startsWith(BOT_PREFIX))
    .sort((a, b) => a.id - b.id);
  const plan = new Map();
  if (!mine.length) return plan;
  // Sozinho no time (disputa de pênaltis): no campo do adversário é o cobrador, no próprio é o goleiro
  if (mine.length === 1) {
    const side = teamId === 1 ? 1 : -1;
    plan.set(mine[0].id, mine[0].disc.pos.x * side > 0 ? { role: 0, chaser: true } : { role: "gk" });
    return plan;
  }
  const gk = mine[0];
  plan.set(gk.id, { role: "gk" });
  const rest = mine.slice(1);
  const byDist = rest.slice().sort((a, b) => dist(a.disc, ball) - dist(b.disc, ball));
  const chasers = new Set(byDist.slice(0, Math.min(2, byDist.length)).map((p) => p.id));
  rest.forEach((p, i) => plan.set(p.id, { role: i, chaser: chasers.has(p.id) }));
  return plan;
}
const BOT_PREFIX = "🤖 Bot";
const dist = (d, ball) => Math.hypot(d.pos.x - ball.pos.x, d.pos.y - ball.pos.y);

// ---------- Conexão ----------
const STATE_NAMES = { "-1": "tentando conexão reversa", 0: "falando com o servidor do Haxball",
  1: "conectando na sala", 2: "esperando o estado do jogo", 3: "dentro", 4: "falhou" };
const lastState = {};
// Explica um erro da conexão em texto (nome do erro do Haxball, ex.: WrongPassword, RoomFull)
const ERROR_NAMES = MAIN ? Object.fromEntries(Object.entries(require("node-haxball")().Errors.ErrorCodes).map(([k, v]) => [v, k])) : {};
function describeError(e) {
  if (e == null) return "";
  if (typeof e === "string") return e.split("\n")[0].slice(0, 120);
  let text = "";
  try { text = e.toString ? String(e.toString() ?? "") : ""; } catch (err) { text = ""; }
  if (text && text !== "[object Object]") return text.split("\n")[0].slice(0, 120);
  if (e.code != null) return `(${ERROR_NAMES[e.code] || "erro " + e.code})`;
  return "";
}
const bots = [];
const retrying = {};
const FIELD = { w: 1800, h: 1200, goal: 160 };   // campo do mapa RSx11

function startBot(n, tryNo = 1) {
  const name = `${BOT_PREFIX} ${String(n).padStart(2, "0")}`;
  let opened = false;
  Utils.generateAuth().then(([, authObj]) => {
    Room.join({ id: ROOM_ID, password: PASSWORD, authObj }, {
      // crappy_router: espera 10 s (em vez de 4) pela conexão direta com a sala, bom para sala em VPS longe
      storage: { player_name: name, avatar: "🤖", crappy_router: true, geo: { flag: "br", lat: -23.55, lon: -46.63 } },
      onConnInfo: (state, extra) => {
        lastState[name] = STATE_NAMES[state] || state;
        // Só mostra erros (o "extra" das outras etapas é texto técnico da conexão)
        if (state === 4 && !opened) lastState[name] = "falhou";
      },
      onOpen: (room) => {
        opened = true;
        lastState[name] = "dentro";
        console.log(`${name} entrou.`);
        const bot = { room, name, lastTeam: 0, gkSent: false };
        bots.push(bot);
        room.onPlayerTeamChange = () => { bot.gkSent = false; };
      },
      onClose: (reason) => {
        lastState[name] = "saiu";
        console.log(`${name} saiu: ${describeError(reason) || "sem motivo informado"}`);
        const i = bots.findIndex((b) => b.name === name);
        if (i >= 0) bots.splice(i, 1);
        // Não conseguiu entrar: tenta de novo daqui a pouco (com mais calma)
        if (!opened && tryNo < MAX_TRIES && !retrying[name]) {
          retrying[name] = true;
          console.log(`${name}: tentando de novo (${tryNo + 1}/${MAX_TRIES})...`);
          setTimeout(() => { retrying[name] = false; startBot(n, tryNo + 1); }, 6000 + Math.random() * 6000);
        }
      },
    });
  }).catch((e) => console.log(name, "erro:", e.message));
}

// 20 vezes por segundo: cada bot olha o jogo e aperta as teclas
if (MAIN) setInterval(() => {
  for (const bot of bots) {
    const room = bot.room;
    const gs = room.gameState;
    const me = room.state && room.state.players.find((p) => p.id === room.currentPlayerId);
    if (!gs || !me || !me.team || me.team.id === 0 || !me.disc) { if (bot.keys !== 0) { room.setKeyState(0); bot.keys = 0; } continue; }
    const ball = gs.physicsState.discs[0];
    const plan = teamPlan(room.state.players, ball, me.team.id).get(me.id);
    if (!plan) continue;
    // O primeiro bot de cada time pede para ser goleiro (a sala só começa com goleiro nos dois times)
    if (plan.role === "gk" && !bot.gkSent) { room.sendChat("!gk"); bot.gkSent = true; }
    const side = me.team.id === 1 ? 1 : -1;
    const keys = decide(me.disc, ball, side, plan.role, FIELD, plan.chaser);
    if (keys !== bot.keys) { room.setKeyState(keys); bot.keys = keys; }
  }
}, 50);

// A cada 15 s: quem ainda não entrou e em que etapa parou
if (MAIN) setInterval(() => {
  const stuck = Object.entries(lastState).filter(([, st]) => !["dentro", "saiu", "falhou"].includes(st));
  if (stuck.length) console.log("Ainda tentando:", stuck.map(([n, st]) => `${n} (${st})`).join(", "));
}, 15000);

if (MAIN) {
  console.log(`Colocando ${COUNT} bots na sala ${ROOM_ID}, um a cada ${JOIN_EVERY_MS / 1000}s...`);
  for (let i = 1; i <= COUNT; i++) setTimeout(() => startBot(i), (i - 1) * JOIN_EVERY_MS);
  console.log("Quando entrarem, arraste os bots para os times. O primeiro bot de cada time vira goleiro. Ctrl+C tira todos.");
}

module.exports = { decide, teamPlan };   // usado no teste
