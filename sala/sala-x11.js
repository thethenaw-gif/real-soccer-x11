/*
 * Sala Real Soccer x11 — Haxball Headless Host
 *
 * Como usar:
 *   1. Abra https://www.haxball.com/headless no navegador.
 *   2. Pegue um token em https://www.haxball.com/headlesstoken e cole em CONFIG.token.
 *   3. Abra o console do navegador (F12 > Console), cole este arquivo inteiro e aperte Enter.
 *   4. O link da sala aparece no console.
 *
 * Estatísticas (craque da partida, !stats, súmula no Discord): cole o estatisticas.js DEPOIS deste
 * arquivo. É opcional; o gerador (gerador/index.html) já junta os dois.
 */
const HaxballJS = require("haxball.js").default;
const nodeDatachannel = require("node-datachannel/polyfill");
require('dotenv').config()

// ===================== CONFIGURAÇÃO =====================
HaxballJS({webrtc: nodeDatachannel}).then((HBInit) => {


const CONFIG = {
    roomName: process.env.ROOM_NAME,
    password: process.env.ROOM_PASSWORD,
    maxPlayers: Number(process.env.MAX_PLAYERS),
    public: process.env.PUBLIC === "true",
    token: process.env.ROOM_TOKEN,

    geo: {
        code: process.env.GEO_CODE,
        lat: Number(process.env.GEO_LAT),
        lon: Number(process.env.GEO_LON)
    },

    noPlayer: process.env.NO_PLAYER === "true",

    adminPassword: process.env.ADMIN_PASSWORD,
    firstPlayerIsAdmin: process.env.FIRST_PLAYER_IS_ADMIN === "true",

    playersPerTeam: Number(process.env.PLAYERS_PER_TEAM),
    matchMinutes: Number(process.env.MATCH_MINUTES),
    maxAddedSeconds: Number(process.env.MAX_ADDED_SECONDS),
    pausesPerTeam: Number(process.env.PAUSES_PER_TEAM),
    requireGk: process.env.REQUIRE_GK === "true",

    offside: process.env.OFFSIDE === "true",
    offsidePauseSeconds: Number(process.env.OFFSIDE_PAUSE_SECONDS),
    restartSeconds: Number(process.env.RESTART_SECONDS),
    restartWarnSeconds: Number(process.env.RESTART_WARN_SECONDS),
    penaltySeconds: Number(process.env.PENALTY_SECONDS),
    fouls: process.env.FOULS === "true",
    foulSeconds: Number(process.env.FOUL_SECONDS),

    stamina: process.env.STAMINA === "true",
    staminaChargeSeconds: Number(process.env.STAMINA_CHARGE_SECONDS),
    staminaSeconds: Number(process.env.STAMINA_SECONDS),
    staminaCooldownSeconds: Number(process.env.STAMINA_COOLDOWN_SECONDS),
    staminaBoost: Number(process.env.STAMINA_BOOST),

    randomEvents: process.env.RANDOM_EVENTS === "true",
    superStaminaChance: Number(process.env.SUPER_STAMINA_CHANCE),
    superStaminaDuration: Number(process.env.SUPER_STAMINA_DURATION),
    superStaminaSeconds: Number(process.env.SUPER_STAMINA_SECONDS),
    rainChance: Number(process.env.RAIN_CHANCE),
    rainDuration: Number(process.env.RAIN_DURATION),
    rainBallDamping: Number(process.env.RAIN_BALL_DAMPING),
    rainPlayerDrag: Number(process.env.RAIN_PLAYER_DRAG),

    strongCurveChance: Number(process.env.STRONG_CURVE_CHANCE),
    strongCurveMultiplier: Number(process.env.STRONG_CURVE_MULTIPLIER),
    perfectFreekickChance: Number(process.env.PERFECT_FREEKICK_CHANCE),
    penaltyPower: Number(process.env.PENALTY_POWER),
    xg: process.env.XG === "true",
    shootout: process.env.SHOOTOUT === "true",
    shootoutKicks: Number(process.env.SHOOTOUT_KICKS),
    penaltyXg: Number(process.env.PENALTY_XG),

    var: process.env.VAR === "true",
    varChancePerMatch: Number(process.env.VAR_CHANCE_PER_MATCH),
    varDelaySeconds: Number(process.env.VAR_DELAY_SECONDS),
    varPauseSeconds: Number(process.env.VAR_PAUSE_SECONDS),

    goalReplay: process.env.GOAL_REPLAY === "true",
    replayPauseSeconds: Number(process.env.REPLAY_PAUSE_SECONDS),

    freekickCurve: Number(process.env.FREEKICK_CURVE),
    cornerCurve: Number(process.env.CORNER_CURVE),
    powershot: process.env.POWERSHOT === "true",
    powershotMax: process.env.POWERSHOR_MAX,               // força do powershot a 100% (peso da bola; a bola normal é 1.65). ORIGINAL: 4.0 (agora -15%)
    powershotLevelSeconds: process.env.POWERSHOT_LEVEL_SECONDS,      // tempo para carregar cada um dos 3 níveis do powershot. ORIGINAL: 1.0 (agora +10%)
    ballRequestCooldownSeconds: process.env.BALL_REQUEST_COOLDOWN_SECONDS,
    kmhFactor: Number(process.env.KMH_FACTOR),

    discord: process.env.DISCORD_LINK,
    autoMessageMinutes: Number(process.env.AUTO_MESSAGE_MINUTES),
  roomName: "Real Soccer x11 | Sala Fechada",
  password: "trocar123",          // senha da sala (null = sem senha)
  maxPlayers: 25,                  // 22 jogadores + reservas/espectadores
  public: true,                    // aparece na lista de salas (com senha, só entra quem souber)
  token: "COLE_SEU_TOKEN_AQUI",    // https://www.haxball.com/headlesstoken
  geo: { code: "br", lat: -23.548194885253906, lon: -46.61796569824219 },   // bandeira e posição na lista de salas (centro de SP, igual às salas "TODOS JOGAM")
  noPlayer: true,

  adminPassword: "admin123",       // !admin admin123 vira admin
  firstPlayerIsAdmin: true,        // primeiro a entrar vira admin se não houver nenhum

  playersPerTeam: 11,
  matchMinutes: 11,                // duração da partida (um tempo só, como na sala original)
  maxAddedSeconds: 120,
  pausesPerTeam: 3,                // pausas por time na partida
  requireGk: true,                 // só começa com um goleiro (!gk) em cada time

  offside: true,                   // impedimento a partir do meio-campo
  offsidePauseSeconds: 3,          // pausa para mostrar as linhas do impedimento (0 = não pausa)
  restartSeconds: 15,              // tempo para cobrar lateral/escanteio/tiro de meta/tiro livre (senão, reverte; 0 = sem limite)
  restartWarnSeconds: 5,           // aviso no chat quando faltar esse tempo
  penaltySeconds: 7,               // tempo para cobrar o pênalti (aparece desenhado no gramado, em cima da bola)
  fouls: true,                     // faltas por segurar quem está com a bola
  foulSeconds: 3,                  // segundos de contato para virar falta
  stamina: true,                   // segurar o X e soltar dá uma arrancada (!stamina liga/desliga)
  staminaChargeSeconds: 1,         // quanto tempo segurando o X para carregar
  staminaSeconds: 4,               // duração da arrancada
  staminaCooldownSeconds: 4,       // espera depois da arrancada antes de poder carregar de novo
  staminaBoost: 0.04,              // força da arrancada (aceleração extra; o normal do boneco é ~0.12)
  randomEvents: true,              // eventos aleatórios (ver EVENTOS ALEATÓRIOS); !eventos liga/desliga
  superStaminaChance: 0.05,        // ⚡ super stamina: chance POR PARTIDA (0.05 = ~1 a cada 20 jogos)
  superStaminaDuration: 25,        //    quanto tempo o evento dura (s)
  superStaminaSeconds: 10,         //    duração da arrancada durante o evento (s)
  rainChance: 0.02,                // 🌧️ chuva: chance POR PARTIDA (0.02 = ~1 a cada 50 jogos)
  rainDuration: 30,                //    quanto tempo a chuva dura (s)
  rainBallDamping: 0.983,          //    bola freia mais (normal 0.99)
  rainPlayerDrag: 0.025,           //    força contra o movimento dos jogadores (~-20% de velocidade)
  strongCurveChance: 0.2,          // chance de um escanteio ou tiro livre vir com "vento forte"
  strongCurveMultiplier: 2.5,      // quanto a curva fica mais forte nesse evento
  perfectFreekickChance: 0.15,     // chance de um tiro livre vir com a barra travada em 100%
  penaltyPower: 0.6,               // força fixa do pênalti (medido no motor: 0.5 → goleiro defende ~50%, 0.6 → ~20%)
  xg: true,                        // expectativa de gol (xG) em cada chute; !xg mostra o placar de xG
  shootout: true,                  // empate no fim = disputa de pênaltis (melhores notas batem primeiro)
  shootoutKicks: 5,                //   cobranças de cada time antes da morte súbita
  penaltyXg: 0.75,                 // xG do pênalti (com força 0.6 o goleiro defende ~1 em 4)
  var: true,                       // evento: o bot erra uma decisão de propósito e o VAR corrige
  varChancePerMatch: 0.018,        //   chance POR PARTIDA de ter um VAR (0.018 ≈ 1 a cada 55 jogos)
  varDelaySeconds: 3,              //   a decisão errada vale por esse tempo antes do VAR chamar o lance
  varPauseSeconds: 3,              //   pausa da revisão
  goalReplay: true,                // recria golaços (de fora da área com power no vermelho) e gols de pênalti
  replayPauseSeconds: 3,           // pausa depois do golaço para todo mundo ver a recriação               // força fixa do pênalti (0.5 ≈ goleiro defende ~50%, medido no motor)
  freekickCurve: 0.02,             // comba do tiro livre: andar de lado na hora do chute faz a bola curvar (0 = sem curva)
  cornerCurve: 0.018,              // curva do escanteio na direção do gol (~17% de desvio num chute médio; 0 = sem curva)
  powershot: true,
  powershotMax: 3.4,               // força do powershot a 100% (peso da bola; a bola normal é 1.65). ORIGINAL: 4.0 (agora -15%)
  powershotLevelSeconds: 1.1,      // tempo para carregar cada um dos 3 níveis do powershot. ORIGINAL: 1.0 (agora +10%)
  ballRequestCooldownSeconds: 6,   // pedir a bola (X 2x): tempo mínimo entre um aviso e outro no chat do time. ORIGINAL: 3
  kmhFactor: 5,                    // conversão da velocidade da bola para km/h (estética)

  discord: "https://discord.gg/SEU-LINK",
  autoMessageMinutes: 4,
};


  // Mapa extraído do replay "HaxEleven RSx11 [1800, 1200]".
  // O conteúdo do mapa fica no FIM do arquivo (função mapaDoEstadio), para não atrapalhar a leitura do código.
  const STADIUM = mapaDoEstadio();

  // Discos extras no fim do mapa para desenhar o impedimento (não colidem com nada)
  const OFF = (function addOffsideDrawing() {
    const first = STADIUM.discs.length;
    const hidden = () => ({ pos: [9999, 9999], radius: 0, invMass: 0, color: "transparent", cMask: [], cGroup: [] });
    // "Fantasma": só o contorno do jogador, sem preenchimento
    const ghost = () => ({ pos: [9999, 9999], radius: 15, invMass: 0, color: "transparent", cMask: [], cGroup: [] });
    for (let i = 0; i < 4; i++) STADIUM.discs.push(hidden());
    STADIUM.discs.push(ghost(), ghost());
    STADIUM.joints.push({ d0: first, d1: first + 1, color: "F2D479", length: 0, strength: 0 });      // amarelo suave
    STADIUM.joints.push({ d0: first + 2, d1: first + 3, color: "E8837A", length: 0, strength: 0 });  // vermelho suave
    return { first, yellow: first, red: first + 2, ghostYellow: first + 4, ghostRed: first + 5, last: first + 5 };
  })();

  // Detectar o X apertado: o Haxball troca o "damping" do jogador enquanto ele segura o chute.
  // Neste mapa os dois valores eram iguais (0.96); a diferença de 0.0001 não muda o jogo.
  STADIUM.playerPhysics = Object.assign({}, STADIUM.playerPhysics, { damping: 0.96, kickingDamping: 0.9599 });
  const KICK_DAMPING_MARK = 0.95995;

  // Gotas de chuva: cada gota é uma linha curta (joint) entre dois discos invisíveis que caem juntos.
  // Não colidem com nada. Ficam escondidas fora do campo até começar a chover.
  const RAIN_DROPS = 70;
  // Cronômetro no gramado: um dígito estilo relógio digital (7 segmentos).
  // Cada segmento é uma linha (joint) entre 2 discos invisíveis; segmento apagado = discos fora do mapa.
  const CLOCK = (function addClockDigit() {
    const first = STADIUM.discs.length;
    for (let i = 0; i < 14; i++) {
      STADIUM.discs.push({ pos: [9999, 9999], radius: 0, invMass: 0, color: "transparent", cMask: [], cGroup: [] });
    }
    for (let i = 0; i < 7; i++) {
      STADIUM.joints.push({ d0: first + 2 * i, d1: first + 2 * i + 1, color: "FFFFFF", length: 0, strength: 0 });
    }
    return { first };
  })();

  // Fantasmas da recriação de golaço: bola, chutador, até 11 adversários, e a linha do chute
  const XG = (function addShotScene() {
    const first = STADIUM.discs.length;
    const ghost = () => ({ pos: [9999, 9999], radius: 15, invMass: 0, color: "transparent", cMask: [], cGroup: [] });
    for (let i = 0; i < 13; i++) STADIUM.discs.push(ghost());
    STADIUM.discs.push({ pos: [9999, 9999], radius: 0, invMass: 0, color: "transparent", cMask: [], cGroup: [] });
    STADIUM.discs.push({ pos: [9999, 9999], radius: 0, invMass: 0, color: "transparent", cMask: [], cGroup: [] });
    STADIUM.joints.push({ d0: first + 13, d1: first + 14, color: "FFFFFF", length: 0, strength: 0 });
    return {
      first, ball: first, shooter: first + 1, others: first + 2, othersCount: 11,
      lineA: first + 13, lineB: first + 14, last: first + 14
    };
  })();

  const RAIN = (function addRainDrops() {
    const first = STADIUM.discs.length;
    for (let i = 0; i < RAIN_DROPS * 2; i++) {
      STADIUM.discs.push({ pos: [9999, 9999], radius: 0, invMass: 0, damping: 1, color: "transparent", cMask: [], cGroup: [] });
    }
    for (let i = 0; i < RAIN_DROPS; i++) {
      STADIUM.joints.push({ d0: first + 2 * i, d1: first + 2 * i + 1, color: "B4D2F0", length: 0, strength: 0 });
    }
    return { first };
  })();

  // ===================== GEOMETRIA DO MAPA =====================
  const FIELD = { x: 1800, y: 1200 };      // linhas do campo
  const GOAL_Y = 172;                      // traves
  const SMALL_AREA = { x: 1535, y: 350 };  // pequena área
  const PENALTY_X = 1275;                  // marca do pênalti
  // Grande área: x de 1050 a 1800, y de -675 a 675. O círculo do tiro de meta fica
  // no centro dela com raio que alcança os quatro cantos, cobrindo a área inteira.
  const BOX = { x0: 1050, x1: 1800, y: 675 };
  const BOX_CENTER_X = (BOX.x0 + BOX.x1) / 2;
  const BOX_RADIUS = Math.ceil(Math.hypot((BOX.x1 - BOX.x0) / 2, BOX.y)) + 2;
  const GK_X = 1760;                       // onde o !gk coloca o goleiro
  const THROW_Y = 1230;                    // lateral: bola 30px fora da linha
  const CORNER = { x: 1765, y: 1165 };
  const GOALKICK_X = 1572;
  const RESTART_RADIUS = 373;              // círculo que afasta os adversários

  const BALL = 0;                          // disco da bola
  const BARRIER = 1;                       // círculo da bola parada
  const BLOCKER = 2;                       // disco sólido em cima da bola nos primeiros 2s
  const BALL_SKIN = 26;                    // disco preso à bola (mesma cor da bola)

const BALL_INVMASS = 1.65;               // bola normal
const BALL_MAX_INVMASS = CONFIG.powershotMax;   // powershot 100% (original 4.0)
const THROW_INVMASS = 1.8;               // bola no lateral (igual à sala original)
const PLAYER_INVMASS = 0.5;
const PLAYER_WEIGHTLESS = 999999;        // na bola parada o corpo não empurra a bola
const COLOR_WHITE = 0xFFFFFF;
const COLOR_WAITING = 0x4A0121;          // bola escura = aguardando cobrança

  const RED = 1, BLUE = 2;
  const TEAM_NAME = { 1: "Red", 2: "Blue" };
  const TEAM_ICON = { 1: "🔴", 2: "🔵" };
  const ATTACK_DIR = { 1: 1, 2: -1 };      // Red ataca para +x, Blue para -x

  // ===================== LIMITE DE DISCOS =====================
  // O Haxball guarda a quantidade de discos (mapa + jogadores em campo) em 1 byte: máximo 255.
  // Passar disso quebra o estado do jogo para quem entra no meio da partida.
  // Os discos extras (impedimento, cronômetro, golaço, chuva) entram nessa conta.
  const MAX_DISCS = 255;
  if (STADIUM.discs.length + 2 * CONFIG.playersPerTeam > MAX_DISCS) {
    throw new Error(`Discos demais: ${STADIUM.discs.length} no mapa + ${2 * CONFIG.playersPerTeam} jogadores ` +
      `passa de ${MAX_DISCS}. Diminua RAIN_DROPS.`);
  }

  // ===================== SALA =====================
  const room = HBInit({
    roomName: CONFIG.roomName,
    password: CONFIG.password,
    maxPlayers: CONFIG.maxPlayers,
    public: CONFIG.public,
    token: CONFIG.token,
    geo: CONFIG.geo || undefined,
    noPlayer: CONFIG.noPlayer,
  });


  room.setCustomStadium(JSON.stringify(STADIUM));
  room.setScoreLimit(0);
  room.setTimeLimit(0);
  room.setTeamsLock(false);   // true = só admins mudam os times

  // ===================== ESTADO =====================
  let S = freshState();
  let gk = { 1: null, 2: null };   // goleiros (continuam entre partidas)
  let admins = new Set();

  function freshState() {
    return {
      regEndSent: false,
      addedTime: 0,
      deadTime: 0,             // segundos de bola parada (vira acréscimo)
      lastPlay: false,
      lastPlayDeadline: 0,
      ended: false,

      touches: [],             // últimos toques: { id, name, team }
      restart: null,           // bola parada em andamento
      throwCheck: null,        // lateral já cobrado, esperando a bola entrar no campo
      lastKickRestartKind: null,
      afterGoal: false,
      outGrace: false,

      offsideSet: null,
      offsideAnim: null,
      tick: 0,
      lastKick: { id: null },  // quem acabou de chutar e ainda está encostado na bola
      exemptPasser: null,      // quem cobrou lateral/escanteio/tiro de meta (passe sem impedimento)
      holder: null, holdTicks: 0, charge: 0,
      curve: null,
      prevBallSpeed: 0,

      pauses: { 1: 0, 2: 0 },
      ready: { 1: false, 2: false },   // goleiros que deram !p durante a pausa
      pausedBy: null,          // time (1/2), "start", "gk" ou "admin"

      stats: {},               // nome -> { g, a, gc }
      flagged: null,           // quem está com a bandeirinha agora
      stamina: {},             // id -> { holdStart, ready, boostUntil, cooldownUntil, gx, gy }
      matchEvent: null,        // evento da partida ativo: { name, until }
      eventSchedule: [],       // eventos sorteados para esta partida: [{ name, at (tick) }]
      forcedRestartEvent: null,  // evento de bola parada forçado pelo admin (!evento vento)
      penaltySetup: null,      // jogadores com cGroup alterado no pênalti: [{ id, base }]
      clockVisible: false,     // cronômetro da bola parada aparecendo no gramado
      xg: { 1: 0, 2: 0 },      // xG somado de cada time
      lastShot: null,          // último chute ao gol (para o xG do gol e a recriação)
      lastKickerId: null,      // quem deu o último chute (para diferenciar chute de desvio)
      var: null,               // revisão do VAR em andamento
      varAt: null,             // momento (tick) do VAR desta partida, se foi sorteado
      forceVar: false,         // !evento var: a próxima decisão sai errada
      sceneVisible: false,     // recriação do golaço aparecendo no campo
      sceneLine: null,         // linha do chute da recriação: { a, b }
      replayPending: false,    // pausa da recriação depois que as posições voltarem
      foul: null,              // contato em andamento: { carrier, fouler, start, lastSeen }
      shootout: null,          // disputa de pênaltis em andamento (ver DISPUTA DE PÊNALTIS)
    };
  }

  // ===================== EXTENSÕES =====================
  // Scripts extras (ex.: estatisticas.js, colado DEPOIS deste) ouvem os eventos da partida por aqui:
  //   onX11("goal", (team, scorer, assist) => { ... })
  // Eventos: join, gameStart, gameStop, tick, touch, kick, restart, goal, foul, offside, sprint, matchEnd.
  // Um erro numa extensão nunca derruba a sala (só aparece no console).
  const HOOKS = {};
  function onX11(name, fn) { (HOOKS[name] = HOOKS[name] || []).push(fn); }
  function emit(name, ...args) {
    const list = HOOKS[name];
    if (!list) return;
    for (const fn of list) {
      try { fn(...args); } catch (e) { console.warn(`[x11] Erro na extensão (${name}):`, e); }
    }
  }
  // Uma extensão pode dar uma nota de 0 a 10 para cada jogador (usada na fila dos pênaltis)
  const X11 = { rating: null };

  // ===================== UTIL =====================
  const say = (msg, color = 0xFFFFFF, style = "normal", target = null) =>
    room.sendAnnouncement(msg, target, color, style, 0);
  const info = (msg, target = null) => say(msg, 0xC7E6BD, "normal", target);
  const alert = (msg) => say(msg, 0xFFD166, "bold");
  const err = (msg, target) => say(msg, 0xFF6B6B, "normal", target);

  const teamPlayers = (t) => room.getPlayerList().filter((p) => p.team === t);
  const isAdmin = (p) => p.admin || admins.has(p.id);
  const other = (t) => (t === RED ? BLUE : RED);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const teamMask = (t) => (t === RED ? room.CollisionFlags.red : room.CollisionFlags.blue);
  const gameRunning = () => room.getScores() != null;

  function stat(name) {
    return (S.stats[name] = S.stats[name] || { g: 0, a: 0, gc: 0 });
  }

  function registerTouch(p) {
    const last = S.touches[0];
    if (!last || last.id !== p.id) {
      emit("touch", p, last);
      const d = room.getPlayerDiscProperties(p.id);
      S.touches.unshift({ id: p.id, name: p.name, team: p.team, pos: d ? { x: d.x, y: d.y } : null });
      S.touches.length = Math.min(S.touches.length, 4);
    }
  }

  function matchEnd() {
    return CONFIG.matchMinutes * 60;
  }

  // ===================== GOLEIROS =====================
  function missingGk() {
    if (S.shootout) return [];   // na disputa de pênaltis o goleiro fica no spec quando não está defendendo
    return [RED, BLUE].filter((t) => gk[t] == null || !teamPlayers(t).some((p) => p.id === gk[t]));
  }

  function sendGkToGoal(t) {
    if (gk[t] == null || !gameRunning()) return;
    room.setPlayerDiscProperties(gk[t], { x: t === RED ? -GK_X : GK_X, y: 0, xspeed: 0, yspeed: 0 });
  }

  // ===================== AVATARES =====================
  // Prioridade: pausa (GK / ❌ / ✅) > temporários (⚽ 👟 👋 🏁) > 🚩 em posição de impedimento
  const avatarNow = {};        // o que cada jogador está mostrando agora
  let tempAvatar = {};         // id -> { text, until (tick) }
  function setAvatar(id, text) {
    if (avatarNow[id] === text) return;
    avatarNow[id] = text;
    room.setPlayerAvatar(id, text);
  }
  function showTemp(id, text, ticks) {
    tempAvatar[id] = { text, until: S.tick + ticks };
    if (!S.pausedBy) setAvatar(id, text);
  }

  function showGkAvatars() {
    for (const p of room.getPlayerList()) {
      if (p.team !== 0) setAvatar(p.id, gk[p.team] === p.id ? "GK" : "❌");
    }
  }

  function clearAvatars() {
    for (const p of room.getPlayerList()) setAvatar(p.id, null);
  }

  // Quem está em posição de impedimento agora (bandeirinha 🚩)
  function offsidePositions(ball) {
    const flagged = new Set();
    if (!CONFIG.offside) return flagged;
    if (S.restart && S.restart.kind !== "freekick") return flagged;
    for (const t of [RED, BLUE]) {
      const dir = ATTACK_DIR[t];
      const opp = teamPlayers(other(t)).map((p) => p.position).filter(Boolean)
        .map((pos) => pos.x * dir).sort((a, b) => b - a);
      if (opp.length < 2) continue;
      const line = Math.max(opp[1], ball.x * dir);
      for (const p of teamPlayers(t)) {
        if (!p.position) continue;
        // Quem está com a bola nunca está impedido (a regra vale para quem vai receber)
        if (Math.hypot(p.position.x - ball.x, p.position.y - ball.y) < 35) continue;
        const ax = p.position.x * dir;
        if (ax > 0 && ax > line + OFFSIDE_EPS) flagged.add(p.id);
      }
    }
    return flagged;
  }

  function updateAvatars(ball) {
    const flagged = offsidePositions(ball);
    S.flagged = flagged;
    for (const p of room.getPlayerList()) {
      if (p.team === 0) continue;
      const t = tempAvatar[p.id];
      if (t && (t.until <= S.tick || (t.text === "👋" && flagged.has(p.id)))) delete tempAvatar[p.id];
      const stam = staminaAvatar(p.id);
      setAvatar(p.id, tempAvatar[p.id] ? tempAvatar[p.id].text : stam ? stam : flagged.has(p.id) ? "🚩" : null);
    }
  }

  // ===================== STAMINA =====================
  // Segurar o X por 1s carrega a stamina (o avatar mostra 🔋 quando está pronta).
  // Ao SOLTAR o X com a stamina pronta, o jogador ganha 4s de arrancada (⚡4 ... ⚡1).
  // Depois vem um cooldown de 4s em que não dá para carregar. Se o jogador tentar
  // (segurar o X) no cooldown, o avatar mostra quanto falta (⏳4 ... ⏳1).
  // Soltar antes de 1s não dá nada; é preciso carregar de novo.
  // Os tempos ficam no CONFIG (staminaChargeSeconds, staminaSeconds, staminaCooldownSeconds).
  // A arrancada é uma "gravidade" no disco do jogador na direção em que ele corre:
  // o motor do Haxball reescreve a velocidade máxima a cada frame, mas não a gravidade.

  // Forças nos jogadores: arrancada da stamina (a favor do movimento) e chuva (contra o movimento)
  function staminaTick() {
    const raining = matchEventActive("rain");
    if (!CONFIG.stamina && !raining && !Object.keys(S.stamina).length) return;
    for (const p of room.getPlayerList()) {
      if (p.team === 0) continue;
      const d = room.getPlayerDiscProperties(p.id);
      if (!d) continue;
      const st = S.stamina[p.id] ||
        (S.stamina[p.id] = { holdStart: null, ready: false, boostUntil: 0, cooldownUntil: 0, gx: 0, gy: 0 });
      const held = CONFIG.stamina && d.damping < KICK_DAMPING_MARK;
      if (S.tick < st.cooldownUntil) {
        st.holdStart = null;                                   // arrancada ou cooldown: não carrega
        st.ready = false;
        if (held && S.tick >= st.boostUntil) st.triedAt = S.tick;   // tentou usar no cooldown: mostra o ⏳
      } else if (held) {
        if (st.holdStart == null) st.holdStart = S.tick;
        if (S.tick - st.holdStart >= CONFIG.staminaChargeSeconds * 60) st.ready = true;
      } else {
        if (st.ready) {                                        // soltou com a stamina pronta: arrancada!
          const secs = matchEventActive("superStamina") ? CONFIG.superStaminaSeconds : CONFIG.staminaSeconds;
          st.boostUntil = S.tick + secs * 60;
          emit("sprint", p);
          st.cooldownUntil = st.boostUntil + CONFIG.staminaCooldownSeconds * 60;
        }
        st.holdStart = null;
        st.ready = false;
      }
      let push = 0;
      if (CONFIG.stamina && S.tick < st.boostUntil) push += CONFIG.staminaBoost;
      if (raining) push -= CONFIG.rainPlayerDrag;
      let gx = 0, gy = 0;
      const sp = Math.hypot(d.xspeed, d.yspeed);
      if (push !== 0 && sp > 0.3) { gx = (d.xspeed / sp) * push; gy = (d.yspeed / sp) * push; }
      // Liga/desliga na hora; mudança de direção no máximo a cada 6 frames (10x/s), para não encher a rede
      const toggled = (gx === 0 && gy === 0) !== (st.gx === 0 && st.gy === 0);
      const big = Math.abs(gx - st.gx) > 0.05 || Math.abs(gy - st.gy) > 0.05;   // mudança grande: na hora
      const turned = Math.abs(gx - st.gx) > 0.006 || Math.abs(gy - st.gy) > 0.006;
      if (toggled || big || (turned && S.tick - (st.lastSet || 0) >= 6)) {
        st.gx = gx; st.gy = gy; st.lastSet = S.tick;
        room.setPlayerDiscProperties(p.id, { xgravity: gx, ygravity: gy });
      }
    }
  }

  function staminaAvatar(id) {
    const st = S.stamina[id];
    if (!CONFIG.stamina || !st) return null;
    if (S.tick < st.boostUntil) return "⚡" + Math.ceil((st.boostUntil - S.tick) / 60);
    // ⏳ só aparece se o jogador tentar usar a stamina no cooldown (some 1s depois de soltar o X)
    if (S.tick < st.cooldownUntil && st.triedAt != null && S.tick - st.triedAt < 60) {
      return "⏳" + Math.ceil((st.cooldownUntil - S.tick) / 60);
    }
    if (st.ready) return "🔋";
    return null;
  }

  function resetStamina() {
    for (const id in S.stamina) {
      const st = S.stamina[id];
      if (st.gx || st.gy) room.setPlayerDiscProperties(+id, { xgravity: 0, ygravity: 0 });
    }
    S.stamina = {};
  }

// ===================== CHAT DO TIME E AFK =====================
// "t mensagem" no chat: só o próprio time vê (no spec, só quem está no spec).
const TEAM_CHAT_COLOR = { 0: 0xD0D0D0, 1: 0xFF9C8F, 2: 0x9CC2FF };
function teamChat(team, text, sound = 1) {
  const label = team === 0 ? "[👀 SPEC]" : `[${TEAM_ICON[team]} TIME]`;
  for (const x of room.getPlayerList()) {
    if (x.team === team) room.sendAnnouncement(`${label} ${text}`, x.id, TEAM_CHAT_COLOR[team], "normal", sound);
  }
}

// !afk: vai para o spec e ninguém consegue colocar no time até digitar !afk de novo
const afk = new Set();
const afkToggleAt = {};          // última vez que usou !afk (evita spam)
const AFK_COOLDOWN_MS = 5000;

// Apertar X duas vezes rápido, longe da bola = pedir a bola (👋), avisando no chat do time
// (o aviso no chat sai no máximo 1 vez a cada CONFIG.ballRequestCooldownSeconds)
const kickHeld = {}, lastPress = {}, lastAsk = {};
function trackKickTaps(ball) {
  for (const p of room.getPlayerList()) {
    if (p.team === 0) continue;
    const d = room.getPlayerDiscProperties(p.id);
    if (!d) continue;
    const held = d.damping < KICK_DAMPING_MARK;
    if (held && !kickHeld[p.id] && !(S.flagged && S.flagged.has(p.id))) {   // impedido não pede a bola
      const far = Math.hypot(d.x - ball.x, d.y - ball.y) > 60;
      if (far && S.tick - (lastPress[p.id] ?? -999) < 24) {
        showTemp(p.id, "👋", 150);
        lastPress[p.id] = -999;
        if (S.tick - (lastAsk[p.id] ?? -999) > CONFIG.ballRequestCooldownSeconds * 60) {   // não repete o aviso logo em seguida
          lastAsk[p.id] = S.tick;
          teamChat(p.team, `👋 ${p.name} pediu a bola!`, 0);
        }
      } else {
        lastPress[p.id] = S.tick;
      }
    }
    kickHeld[p.id] = held;
  }
}

  function warnMissingGk() {
    for (const t of missingGk()) {
      alert(`[🧤] Falta goleiro no ${TEAM_NAME[t]} ${TEAM_ICON[t]}. Use !gk`);
    }
  }

  // ===================== COR / PESO DA BOLA =====================
  // A força do chute no Haxball é proporcional ao invMass da bola.
  // Bola parada e powershot funcionam mudando o invMass, como na sala original.
  let ballLook = { invMass: null, color: null };
  function setBall(invMass, color) {
    const props = {};
    if (invMass != null && Math.abs(invMass - ballLook.invMass) > 0.0005) props.invMass = ballLook.invMass = invMass;
    if (color != null && color !== ballLook.color) props.color = ballLook.color = color;
    if (Object.keys(props).length) room.setDiscProperties(BALL, props);
    if (props.color != null) room.setDiscProperties(BALL_SKIN, { color: props.color });
  }
  function resetBall() {
    ballLook = { invMass: null, color: null };
    setBall(BALL_INVMASS, COLOR_WHITE);
    room.setDiscProperties(BALL, { xgravity: 0, ygravity: 0 });
  }
  function lerpColor(a, b, t) {
    const ch = (c, s) => (c >> s) & 255;
    const mix = (s) => Math.round(ch(a, s) + (ch(b, s) - ch(a, s)) * t) << s;
    return mix(16) | mix(8) | mix(0);
  }
  function powerColor(pct) {
    const stops = [COLOR_WHITE, 0x52FA58, 0xFEFE00, 0xEC1C24];
    const pos = clamp(pct, 0, 1) * 3, i = Math.min(2, Math.floor(pos));
    return lerpColor(stops[i], stops[i + 1], pos - i);
  }

  function setPlayersWeight(invMass) {
    for (const p of room.getPlayerList()) {
      if (p.team !== 0) room.setPlayerDiscProperties(p.id, { invMass });
    }
  }

  // ===================== BARRA DE FORÇA =====================
  // Discos 28-46 do mapa: 29 e 30 são as pontas, 31-46 formam o degradê
  // (as cores vêm dos joints do mapa) e o 28 é o ponto que sobe e desce.
  function showPowerBar(bx, by) {
    const x = bx + 100;
    room.setDiscProperties(29, { x, y: by - 32, xspeed: 0, yspeed: 0 });
    room.setDiscProperties(30, { x, y: by + 32, xspeed: 0, yspeed: 0 });
    for (let i = 31; i <= 46; i++) {
      room.setDiscProperties(i, { x, y: by - 32 + (64 * (i - 30)) / 17, xspeed: 0, yspeed: 0 });
    }
    room.setDiscProperties(28, { x, y: by, xspeed: 0, yspeed: 0.8 });
  }
  function hidePowerBar() {
    for (let i = 28; i <= 46; i++) room.setDiscProperties(i, { x: 9990, y: 9999, xspeed: 0, yspeed: 0 });
  }
  // Força da cobrança: o ponto da barra, ou 100% na falta perfeita
  function restartPower(r) {
    if (r.kind === "penalty") return CONFIG.penaltyPower;
    return r.event === "perfectFreekick" ? PERFECT_POWER : powerBarValue(r.y);
  }
  function powerBarValue(by) {
    const d = room.getDiscProperties(28);
    return d ? clamp((by + 32 - d.y) / 64, 0, 1) : 0.5;   // topo = 100%
  }

  // ===================== BOLA PARADA =====================
  // throw (lateral): bola solta dentro do círculo; vale chutar a qualquer momento.
  //   Revertido para o outro time se a bola sair do círculo, passar da linha sem
  //   ser chutada, ou se o chute não colocar a bola dentro do campo.
  // corner / goalkick / freekick: bola presa, 2s de espera, barra de força, só vale chute.
  const RESTART_LABEL = {
    throw: "Lateral", corner: "Escanteio", goalkick: "Tiro de meta", freekick: "Tiro livre", penalty: "Pênalti",
  };
  const POWER_LABEL = {
    corner: "do escanteio", goalkick: "do tiro de meta", freekick: "do tiro livre", penalty: "do pênalti",
  };
  const LOCK_TICKS = 120;      // 2s sem poder chutar
  const BAR_DELAY = 60;        // barra aparece depois de 1s
  const THROW_CHECK_TICKS = 90;      // 1,5s para a bola do lateral entrar no campo

  function parkBarrier() {
    room.setDiscProperties(BARRIER, { x: 9999, y: 9999, radius: 0, cMask: room.CollisionFlags.blue });
    room.setDiscProperties(BLOCKER, { x: 9999, y: 9999 });
  }

  // ---------- Cronômetro no gramado ----------
  //  a           segmentos do dígito (estilo relógio digital)
  // f b
  //  g
  // e c
  //  d
  const CLOCK_W = 22, CLOCK_H = 44;
  const CLOCK_SEGS = {   // [x0, y0, x1, y1] em frações da largura/altura
    a: [0, 0, 1, 0], b: [1, 0, 1, 0.5], c: [1, 0.5, 1, 1], d: [0, 1, 1, 1],
    e: [0, 0.5, 0, 1], f: [0, 0, 0, 0.5], g: [0, 0.5, 1, 0.5],
  };
  const CLOCK_DIGITS = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgedc", "abc", "abcdefg", "abcdfg"];

  function showClock(n, bx, by) {
    const on = CLOCK_DIGITS[clamp(n, 0, 9)];
    const ox = bx - CLOCK_W / 2, oy = by - 50 - CLOCK_H;   // em cima da bola
    Object.keys(CLOCK_SEGS).forEach((seg, i) => {
      const a = CLOCK.first + 2 * i;
      if (on.includes(seg)) {
        const [x0, y0, x1, y1] = CLOCK_SEGS[seg];
        room.setDiscProperties(a, { x: ox + x0 * CLOCK_W, y: oy + y0 * CLOCK_H });
        room.setDiscProperties(a + 1, { x: ox + x1 * CLOCK_W, y: oy + y1 * CLOCK_H });
      } else {
        room.setDiscProperties(a, { x: 9999, y: 9999 });
        room.setDiscProperties(a + 1, { x: 9999, y: 9999 });
      }
    });
    S.clockVisible = true;
  }

  function hideClock() {
    if (!S.clockVisible) return;
    for (let i = 0; i < 14; i++) room.setDiscProperties(CLOCK.first + i, { x: 9999, y: 9999 });
    S.clockVisible = false;
  }

  function startRestart(kind, team, x, y, opts = {}) {
    hideClock();
    if (S.restart && S.restart.kind !== "throw") setPlayersWeight(PLAYER_INVMASS);
    clearPenaltySetup();
    emit("restart", team);
    S.restart = { kind, team, x, y, since: room.getScores().time, ticks: 0, bar: false, warned: {}, taker: opts.taker };
    S.throwCheck = null; S.foul = null;
    S.offsideSet = null; S.exemptPasser = null;
    S.charge = 0; S.holder = null; S.holdTicks = 0;
    S.curve = null; S.outGrace = true;
    hidePowerBar();
    room.setDiscProperties(BALL, { x, y, xspeed: 0, yspeed: 0, xgravity: 0, ygravity: 0 });
    ballLook = { invMass: null, color: null };
    setBall(kind === "throw" ? THROW_INVMASS : BALL_INVMASS, COLOR_WAITING);
    const bc = kind === "goalkick" ? { x: Math.sign(x) * BOX_CENTER_X, y: 0 } : { x, y };
    const radius = kind === "corner" ? 750 : kind === "goalkick" ? BOX_RADIUS
      : kind === "freekick" ? freekickRadius(team, x, y) : RESTART_RADIUS;
    room.setDiscProperties(BARRIER, {
      x: bc.x, y: bc.y, radius: kind === "penalty" ? 0 : radius, cMask: teamMask(other(team)),
    });
    if (kind === "penalty") setupPenalty(team, opts.taker);
    if (kind === "throw") {
      room.setDiscProperties(BLOCKER, { x: 9999, y: 9999 });
    } else {
      room.setDiscProperties(BLOCKER, { x, y });
      setPlayersWeight(PLAYER_WEIGHTLESS);
    }
    info(`[⚽] ${RESTART_LABEL[kind]} para o ${TEAM_NAME[team]} ${TEAM_ICON[team]}.`);
    rollRandomEvent(S.restart);
    if (kind === "goalkick" && gk[team] != null) {
      info("[🧤] O goleiro pode usar !lado ou !centro.", gk[team]);
    }
  }

  function warnOnce(p, msg) {
    const r = S.restart;
    if (!r.warned[p.id]) { r.warned[p.id] = true; err(msg, p.id); }
  }

  function restartTimeout(r) {
    if (S.shootout && r.kind === "penalty") return shootoutResult(false, `${S.shootout.takerName} não bateu em ${CONFIG.penaltySeconds} segundos`);
    const to = other(r.team);
    clearPenaltySetup();
    const secs = r.kind === "penalty" ? CONFIG.penaltySeconds : CONFIG.restartSeconds;
    alert(`[⏱] Passou de ${secs}s e o ${TEAM_NAME[r.team]} não cobrou o ${RESTART_LABEL[r.kind].toLowerCase()}! Revertido para o ${TEAM_NAME[to]} ${TEAM_ICON[to]}.`);
    S.restart = null;
    const side = Math.sign(r.x) || 1;
    if (r.kind === "corner") startRestart("goalkick", to, side * GOALKICK_X, 0);
    else if (r.kind === "goalkick") startRestart("corner", to, side * CORNER.x, (r.sideY || (r.y < 0 ? -1 : 1)) * CORNER.y);
    else if (r.kind === "penalty") startRestart("goalkick", to, side * GOALKICK_X, 0);
    else startRestart(r.kind, to, r.x, r.y);   // lateral e tiro livre: mesmo lugar
  }

  function revertThrow(team, x, y, reason) {
    const to = other(team);
    S.restart = null;
    alert(`[⚠] Lateral mal cobrado: ${reason}. Vai para o ${TEAM_NAME[to]} ${TEAM_ICON[to]}.`);
    startRestart("throw", to, x, y);
  }

  function restartTick(ball) {
    const r = S.restart;
    if (r.frozen) return;   // VAR revisando: a cobrança errada fica parada
    r.ticks++;
    // Na sala real a bola chega no lugar alguns frames depois do comando.
    // Até ela chegar, nenhuma regra é aplicada.
    if (!r.settled) {
      if (Math.hypot(ball.x - r.x, ball.y - r.y) < 3) r.settled = true;
      else {
        if (r.ticks % 30 === 0) room.setDiscProperties(BALL, { x: r.x, y: r.y, xspeed: 0, yspeed: 0 });
        return;
      }
    }
    // Tempo para cobrar: passou, a cobrança é revertida para o outro time
    r.live = (r.live || 0) + 1;
    const limit = (r.kind === "penalty" ? CONFIG.penaltySeconds : CONFIG.restartSeconds) * 60;
    if (limit > 0) {
      const left = Math.ceil((limit - r.live) / 60);
      if (r.kind === "penalty") {
        // Pênalti: cronômetro no gramado (7, 6, ... 1)
        if (left !== r.clockShown && left <= 9) { r.clockShown = left; showClock(left, r.x, r.y); }
      } else if (r.live === limit - CONFIG.restartWarnSeconds * 60 && limit > CONFIG.restartWarnSeconds * 60) {
        info(`[⏱] ${CONFIG.restartWarnSeconds} segundos para cobrar o ${RESTART_LABEL[r.kind].toLowerCase()}!`);
      }
      if (r.live >= limit) return restartTimeout(r);
    }
    if (r.kind === "throw") {
      // Adversário encostou (ainda sendo empurrado pelo círculo): a bola volta ao lugar, sem punir ninguém
      for (const p of teamPlayers(other(r.team))) {
        const d = room.getPlayerDiscProperties(p.id);
        if (d && Math.hypot(d.x - ball.x, d.y - ball.y) - d.radius - ball.radius < 3) {
          if (r.ticks - (r.fixedAt || -999) > 30) {
            r.fixedAt = r.ticks;
            room.setDiscProperties(BALL, { x: r.x, y: r.y, xspeed: 0, yspeed: 0 });
          }
          return;
        }
      }
      if (Math.hypot(ball.x - r.x, ball.y - r.y) > RESTART_RADIUS) {
        return revertThrow(r.team, r.x, r.y, "a bola saiu do círculo");
      }
      if (Math.abs(ball.y) < FIELD.y) {
        return revertThrow(r.team, r.x, r.y, "a bola passou da linha sem ser chutada");
      }
      return;
    }
    if (!r.unlocked && r.ticks >= LOCK_TICKS) {
      r.unlocked = true;
      room.setDiscProperties(BLOCKER, { x: 9999, y: 9999 });
    }
    if (r.kind === "penalty" && r.unlocked && penaltyRunTick(r, ball)) return;
    // A bola NÃO é reposicionada a cada frame: na sala real os comandos do host chegam
    // alguns frames depois e anulariam o chute. Ela fica parada porque o corpo dos
    // jogadores não empurra (sem peso). Só corrige se ela andar de verdade (> 20px).
    if (Math.hypot(ball.x - r.x, ball.y - r.y) > 20 && r.ticks - (r.fixedAt || -999) > 60) {
      r.fixedAt = r.ticks;
      room.setDiscProperties(BALL, { x: r.x, y: r.y, xspeed: 0, yspeed: 0 });
    }
    if (!r.bar && r.ticks >= BAR_DELAY) {
      r.bar = true;
      showPowerBar(r.x, r.y);
      if (r.event === "perfectFreekick") room.setDiscProperties(28, { y: r.y - 30, yspeed: 0 });   // ponto travado no topo
      if (r.kind === "penalty") room.setDiscProperties(28, { y: r.y + 32 - 64 * PENALTY_BAR_MARK, yspeed: 0 }); // travado no verde
    }
    if (r.bar) setBall(0.8 + 3.0 * restartPower(r), null);
  }

  function endRestart(kicker) {
    const r = S.restart;
    if (!r) return;
    const lost = room.getScores().time - r.since;
    if (lost > 5) S.deadTime += lost - 5;
    S.lastKickRestartKind = kicker ? r.kind : null;   // isenção de impedimento só se alguém cobrou
    S.restart = null;
    hideClock();
    if (r.kind !== "throw") setPlayersWeight(PLAYER_INVMASS);
    clearPenaltySetup();
    if (kicker && r.bar && r.kind !== "penalty") {
      info(`[⚽] Potência ${POWER_LABEL[r.kind]}: ${Math.round(restartPower(r) * 100)}%`);
    }
    if (kicker && r.kind === "throw") S.throwCheck = { team: r.team, x: r.x, y: r.y, ticks: 0 };
    if (kicker && (r.kind === "corner" || r.kind === "goalkick" || r.kind === "freekick")) {
      startCurve(kicker, r.kind, r.event);
    }
    hidePowerBar();
    parkBarrier();
    resetBall();
  }

  // Lateral cobrado: a bola precisa entrar no campo
  function throwCheckTick(ball) {
    const c = S.throwCheck;
    // Bateu em adversário que estava fora da linha branca: lateral de novo para o mesmo time, no lugar do contato
    for (const p of teamPlayers(other(c.team))) {
      const d = room.getPlayerDiscProperties(p.id);
      if (!d || Math.abs(d.y) <= FIELD.y) continue;
      if (Math.hypot(d.x - ball.x, d.y - ball.y) - d.radius - ball.radius < 2) {
        S.throwCheck = null;
        info(`[↩] A bola bateu em ${p.name}, que estava fora do campo. Lateral de novo para o ${TEAM_NAME[c.team]} ${TEAM_ICON[c.team]}, no lugar do contato.`);
        startRestart("throw", c.team, clamp(ball.x, -FIELD.x + 30, FIELD.x - 30), Math.sign(c.y) * THROW_Y);
        return true;
      }
    }
    if (Math.abs(ball.y) < FIELD.y - ball.radius && Math.abs(ball.x) < FIELD.x) {
      S.throwCheck = null;
      S.outGrace = false;
      return false;
    }
    if (++c.ticks > THROW_CHECK_TICKS || Math.abs(ball.x) > FIELD.x) {
      S.throwCheck = null;
      revertThrow(c.team, c.x, c.y, "o chute não colocou a bola no campo");
      return true;
    }
    return false;
  }

  // Comba: o movimento do jogador de lado na hora do chute faz a bola curvar
  function startCurve(kicker, kind, event) {
    const b = room.getDiscProperties(BALL);
    const p = room.getPlayerDiscProperties(kicker.id);
    const sp = Math.hypot(b.xspeed, b.yspeed);
    if (!p || sp < 0.1) return;
    const dx = b.xspeed / sp, dy = b.yspeed / sp;
    // Comba pelo movimento do jogador de lado na hora do chute
    const along = p.xspeed * dx + p.yspeed * dy;
    // Tiro livre: comba mais forte (dá para contornar a barreira andando de lado na hora do chute)
    const fk = kind === "freekick";
    const factor = fk ? CONFIG.freekickCurve : 0.012, cap = fk ? CONFIG.freekickCurve * 2.5 : 0.03;
    let gx = (p.xspeed - along * dx) * factor, gy = (p.yspeed - along * dy) * factor;
    const g = Math.hypot(gx, gy);
    if (g > cap) { gx *= cap / g; gy *= cap / g; }
    let ticks = fk ? 90 : 50, decay = fk ? 0.99 : 0.983;
    // Escanteio: curva fixa e suave puxando para o gol (dá para fazer gol olímpico mirando um pouco para dentro)
    // Tiro livre com vento: mesma curva forte, puxando para o gol que o time ataca
    if ((kind === "corner" || (kind === "freekick" && event === "strongCurve")) && CONFIG.cornerCurve > 0) {
      const goalX = kind === "corner" ? Math.sign(b.x) * FIELD.x : ATTACK_DIR[kicker.team] * FIELD.x;
      let nx = goalX - b.x, ny = -b.y;                          // direção do centro do gol
      const a = nx * dx + ny * dy;
      nx -= a * dx; ny -= a * dy;                               // só a parte de lado (perpendicular ao chute)
      const nl = Math.hypot(nx, ny);
      const strength = CONFIG.cornerCurve * (event === "strongCurve" ? CONFIG.strongCurveMultiplier : 1);
      if (nl > 0.001) { gx += (nx / nl) * strength; gy += (ny / nl) * strength; }
      ticks = 120; decay = 1;   // constante por 2s: a curva aparece mais no fim, como num gol olímpico de verdade
    }
    if (Math.hypot(gx, gy) < 0.002) return;
    S.curve = { gx, gy, ticks, decay, kicker: kicker.id };
  }

  // Outro jogador tocou na bola: a curva acaba
  function stopCurve(byId) {
    if (!S.curve || S.curve.kicker === byId) return;
    S.curve = null;
    room.setDiscProperties(BALL, { xgravity: 0, ygravity: 0 });
  }
  function curveTick() {
    const c = S.curve;
    if (!c) return;
    if (--c.ticks <= 0) {
      S.curve = null;
      room.setDiscProperties(BALL, { xgravity: 0, ygravity: 0 });
      return;
    }
    c.gx *= c.decay; c.gy *= c.decay;
    room.setDiscProperties(BALL, { xgravity: c.gx, ygravity: c.gy });
  }

  function checkBallOut(ball) {
    const r = ball.radius;
    // Depois de uma cobrança a bola pode ainda estar fora; só checa quando entrar no campo
    if (S.outGrace) {
      if (Math.abs(ball.y) < FIELD.y && Math.abs(ball.x) < FIELD.x) S.outGrace = false;
      else return;
    }
    // Lateral
    if (Math.abs(ball.y) > FIELD.y + r) {
      const last = S.touches[0];
      const team = last ? other(last.team) : RED;
      const x = clamp(ball.x, -FIELD.x + 30, FIELD.x - 30), y = Math.sign(ball.y) * THROW_Y;
      return outOfPlay(() => {
        if (varWrongRestart("throw", team, x, y, "throw", other(team), x, y, ball)) return;
        startRestart("throw", team, x, y);
      });
    }
    // Linha de fundo (fora do gol)
    if (Math.abs(ball.x) > FIELD.x + r && Math.abs(ball.y) > GOAL_Y) {
      const side = Math.sign(ball.x);             // -1 = campo do Red, +1 = campo do Blue
      const defender = side < 0 ? RED : BLUE;
      const last = S.touches[0];
      const cx = side * CORNER.x, cy = Math.sign(ball.y) * CORNER.y, gkx = side * GOALKICK_X;
      if (last && last.team === defender) {
        return outOfPlay(() => {
          if (varWrongRestart("corner", other(defender), cx, cy, "goalkick", defender, gkx, 0, ball)) return;
          startRestart("corner", other(defender), cx, cy);
        });
      }
      return outOfPlay(() => {
        if (varWrongRestart("goalkick", defender, gkx, 0, "corner", other(defender), cx, cy, ball)) return;
        startRestart("goalkick", defender, gkx, 0);
        S.restart.sideY = Math.sign(ball.y) || 1;   // lado por onde saiu (para o escanteio, se reverter)
      });
    }
  }

  function outOfPlay(restartFn) {
    if (S.lastPlay) return endMatch();
    restartFn();
  }

  // ===================== EVENTOS ALEATÓRIOS =====================
  // Sorteados no início de cada bola parada. Para criar um novo evento:
  //   1. adicione um item em RANDOM_EVENTS (em quais cobranças vale, chance e mensagem);
  //   2. use restart.event === "nome" onde o efeito acontece.
  const RANDOM_EVENTS = [
    {
      name: "strongCurve",
      kinds: ["corner", "freekick"],
      chance: () => CONFIG.strongCurveChance,
      message: (r) => `[🌪️] EVENTO: vento forte ${r.kind === "corner" ? "neste escanteio" : "neste tiro livre"}! ` +
        `A curva vai ser ${CONFIG.strongCurveMultiplier}x maior.`,
    },
    {
      name: "perfectFreekick",
      kinds: ["freekick"],
      chance: () => CONFIG.perfectFreekickChance,
      message: () => "[🎯] EVENTO: falta perfeita! A barra de força está travada em 100%.",
    },
  ];
  const PERFECT_POWER = 1;   // falta perfeita: 100%

  // ---------- Eventos da partida (duram um tempo) ----------
  // Sorteados UMA VEZ no começo de cada partida: se o evento vai acontecer e em que minuto.
  // Caem entre o 1º minuto e o penúltimo. Só um ativo por vez (o segundo espera o primeiro acabar).
  const MATCH_EVENTS = [
    {
      name: "superStamina",
      chance: () => CONFIG.superStaminaChance,
      duration: () => CONFIG.superStaminaDuration,
      start: () => alert(`[⚡] EVENTO RARO: SUPER STAMINA! Por ${CONFIG.superStaminaDuration}s, a arrancada dura ${CONFIG.superStaminaSeconds} segundos.`),
      end: () => info("[⚡] Acabou a super stamina. A arrancada volta ao normal."),
    },
    {
      name: "rain",
      chance: () => CONFIG.rainChance,
      duration: () => CONFIG.rainDuration,
      start: () => {
        alert(`[🌧️] EVENTO RARO: COMEÇOU A CHOVER! Gramado pesado por ${CONFIG.rainDuration}s: bola e jogadores mais lentos.`);
        room.setDiscProperties(BALL, { damping: CONFIG.rainBallDamping });
        startRainDrops();
      },
      end: () => {
        info("[🌤️] A chuva parou. O gramado volta ao normal.");
        room.setDiscProperties(BALL, { damping: BALL_DAMPING });
        // As gotas que estão caindo terminam de cair; nenhuma nova nasce
      },
    },
  ];
  const BALL_DAMPING = 0.99;

  // ---------- Animação da chuva ----------
  const DROP_LEN = 34;                     // comprimento do risco
  const DROP_VX = 3, DROP_VY = 22;         // um pouco inclinada, caindo rápido
  const DROP_TOP = -1350, DROP_BOTTOM = 1350;
  const DROP_LEFT = -1950, DROP_RIGHT = 1950;
  const GOLDEN = 0.6180339887;             // espalha as alturas iniciais sem formar padrão
  let rainDropY = [];                      // posição prevista de cada gota (evita ler 120 discos por frame)

  function spawnDrop(i, y) {
    // Distribuição uniforme: o campo é dividido em faixas verticais, uma por gota,
    // e a gota cai num ponto sorteado dentro da sua faixa. Assim não formam aglomerados.
    const slot = (DROP_RIGHT - DROP_LEFT) / RAIN_DROPS;
    const x = DROP_LEFT + (i + Math.random()) * slot;
    const a = RAIN.first + 2 * i;
    room.setDiscProperties(a, { x, y, xspeed: DROP_VX, yspeed: DROP_VY });
    room.setDiscProperties(a + 1, { x: x + DROP_LEN * DROP_VX / DROP_VY, y: y + DROP_LEN, xspeed: DROP_VX, yspeed: DROP_VY });
    rainDropY[i] = y;
  }
  function parkDrop(i) {
    const a = RAIN.first + 2 * i;
    room.setDiscProperties(a, { x: 9999, y: 9999, xspeed: 0, yspeed: 0 });
    room.setDiscProperties(a + 1, { x: 9999, y: 9999, xspeed: 0, yspeed: 0 });
    rainDropY[i] = null;
  }
  function startRainDrops() {
    // Espalha as gotas pelo campo todo de uma vez, cada uma numa altura diferente (sequência áurea),
    // para a chuva começar cheia e sem cair "em ondas"
    for (let i = 0; i < RAIN_DROPS; i++) {
      const phase = (i * GOLDEN) % 1;
      spawnDrop(i, DROP_TOP + phase * (DROP_BOTTOM - DROP_TOP));
    }
  }
  function rainTick() {
    if (!rainDropY.length) return;
    const raining = matchEventActive("rain");
    let alive = 0;
    for (let i = 0; i < RAIN_DROPS; i++) {
      if (rainDropY[i] == null) continue;
      rainDropY[i] += DROP_VY;
      if (rainDropY[i] > DROP_BOTTOM) {
        if (raining) spawnDrop(i, rainDropY[i] - (DROP_BOTTOM - DROP_TOP));   // volta lá para cima, mantendo o espaçamento
        else { parkDrop(i); continue; }
      }
      alive++;
    }
    if (!alive && !raining) rainDropY = [];
  }
  function clearRainDrops() {
    for (let i = 0; i < rainDropY.length; i++) if (rainDropY[i] != null) parkDrop(i);
    rainDropY = [];
  }

  function matchEventActive(name) {
    return S.matchEvent != null && S.matchEvent.name === name;
  }

  function startMatchEvent(ev) {
    if (S.matchEvent) endMatchEvent();
    S.matchEvent = { name: ev.name, until: S.tick + ev.duration() * 60 };
    ev.start();
  }

  function endMatchEvent() {
    const cur = S.matchEvent;
    if (!cur) return;
    S.matchEvent = null;
    const ev = MATCH_EVENTS.find((e) => e.name === cur.name);
    if (ev) ev.end();
  }

  // No início da partida: sorteia quais eventos vão acontecer e quando
  function scheduleMatchEvents() {
    S.eventSchedule = [];
    if (!CONFIG.randomEvents) return;
    const first = 60 * 60, last = Math.max(first, (CONFIG.matchMinutes - 1) * 60 * 60);
    for (const ev of MATCH_EVENTS) {
      if (Math.random() < ev.chance()) {
        S.eventSchedule.push({ name: ev.name, at: Math.floor(first + Math.random() * (last - first)) });
      }
    }
    S.eventSchedule.sort((a, b) => a.at - b.at);
  }

  function matchEventTick() {
    if (S.matchEvent && S.tick >= S.matchEvent.until) endMatchEvent();
    if (!CONFIG.randomEvents || S.matchEvent || !S.eventSchedule.length) return;
    if (S.tick < S.eventSchedule[0].at) return;
    const next = S.eventSchedule.shift();            // se outro evento estava ativo, este esperou ele acabar
    const ev = MATCH_EVENTS.find((e) => e.name === next.name);
    if (ev) startMatchEvent(ev);
  }

  function rollRandomEvent(restart) {
    if (!restart) return;
    // Forçado pelo admin com !evento vento
    if (S.forcedRestartEvent) {
      const ev = RANDOM_EVENTS.find((e) => e.name === S.forcedRestartEvent);
      if (ev && ev.kinds.includes(restart.kind)) {
        S.forcedRestartEvent = null;
        restart.event = ev.name;
        alert(ev.message(restart));
        return;
      }
    }
    if (!CONFIG.randomEvents) return;
    // Um sorteio só: cada evento ocupa uma faixa (ex.: tiro livre = 0-20% vento, 20-35% falta perfeita),
    // assim cada um sai na chance exata e nunca dois na mesma cobrança.
    let r = Math.random();
    for (const ev of RANDOM_EVENTS) {
      if (!ev.kinds.includes(restart.kind)) continue;
      if (r < ev.chance()) {
        restart.event = ev.name;
        alert(ev.message(restart));
        return;
      }
      r -= ev.chance();
    }
  }

  // ===================== ANIMAÇÕES =====================
  // As animações andam junto com os frames do jogo (onGameTick, 60 por segundo).
  // NÃO usar setInterval/setTimeout para animar: a aba do headless quase sempre fica em segundo plano
  // e o Chrome desacelera os timers dela para 1 vez por segundo (a animação "morria" no começo).
  // Com o jogo pausado não há frames, então as animações rodam antes da pausa.
  const LINE_ANIM_FRAMES = 90;   // 1,5 s para as linhas crescerem
  const GLIDE_DAMPING = 0.95;    // desaceleração do deslize (0.95^90 ≈ 1%: chega quase parando)

  // Faz um disco deslizar de "from" até "to" em `frames` frames, com desaceleração no fim.
  // Em vez de mudar a posição a cada frame (degraus, e 1 mensagem por frame), dá velocidade ao disco
  // e deixa o próprio jogo movê-lo: cada jogador vê o movimento suave na taxa de quadros dele.
  // No fim, crava a posição exata e zera a velocidade. Só 2 mensagens por animação.
  function glide(name, disc, from, to, frames, done) {
    const k = 1 - GLIDE_DAMPING;
    const total = 1 - Math.pow(GLIDE_DAMPING, frames);       // fração do caminho feita em `frames`
    room.setDiscProperties(disc, {
      x: from.x, y: from.y, damping: GLIDE_DAMPING,
      xspeed: ((to.x - from.x) * k) / total, yspeed: ((to.y - from.y) * k) / total,
    });
    startAnim(name, frames, () => { }, () => {
      room.setDiscProperties(disc, { x: to.x, y: to.y, xspeed: 0, yspeed: 0 });
      if (done) done();
    });
  }
  let anims = [];

  function startAnim(name, frames, update, done) {
    anims = anims.filter((a) => a.name !== name);
    anims.push({ name, frames, f: 0, update, done });
    update(0);
  }

  function stopAnim(name) {
    anims = anims.filter((a) => a.name !== name);
  }

  function animTick() {
    if (!anims.length) return;
    for (const a of anims.slice()) {
      a.f++;
      const progress = Math.min(1, a.f / a.frames);
      if (a.f % 2 === 0 || progress >= 1) a.update(progress);   // 30 atualizações por segundo bastam
      if (progress >= 1) {
        anims = anims.filter((x) => x !== a);
        if (a.done) a.done();
      }
    }
  }

  // ===================== IMPEDIMENTO (Regra 11) =====================
  // Posição de impedimento, no momento em que um companheiro joga ou toca a bola:
  //   - estar no campo do adversário (no meio-campo exato não conta);
  //   - estar mais perto da linha de fundo adversária do que a bola E do que o
  //     penúltimo adversário (o goleiro conta como adversário). Na mesma linha = legal.
  // Só vira infração se o jogador participar do lance (tocar na bola).
  // Não há impedimento direto de lateral, escanteio e tiro de meta.
  // Um chute do adversário (jogada deliberada) zera; desvio/defesa (toque rápido sem chute) não zera.
  // Tiro livre para o adversário no lugar onde a infração aconteceu.
  const OFFSIDE_EPS = 0.5;
  const UNITS_TO_M = 105 / (2 * FIELD.x);   // campo de 105 m

  function recordOffside(passer) {
    if (!CONFIG.offside) return;
    if (S.exemptPasser === passer.id) return;   // ainda é o toque da cobrança de lateral/escanteio/tiro de meta
    const dir = ATTACK_DIR[passer.team];
    const ball = room.getDiscProperties(BALL);
    const opponents = teamPlayers(other(passer.team))
      .map((p) => ({ p, d: room.getPlayerDiscProperties(p.id) })).filter((o) => o.d)
      .sort((a, b) => b.d.x * dir - a.d.x * dir);
    if (opponents.length < 2) { S.offsideSet = null; return; }
    const second = opponents[1];
    const byBall = ball.x * dir > second.d.x * dir;
    const lineX = byBall ? ball.x : second.d.x;
    const players = new Map(), all = new Map();
    for (const p of teamPlayers(passer.team)) {
      if (p.id === passer.id) continue;
      const d = room.getPlayerDiscProperties(p.id);
      if (!d) continue;
      all.set(p.id, { x: d.x, y: d.y });   // posição de todos no passe (o VAR usa)
      const ax = d.x * dir;
      if (ax > 0 && ax > lineX * dir + OFFSIDE_EPS) players.set(p.id, { x: d.x, y: d.y });
    }
    S.offsideSet = {
      team: passer.team, passer: passer.id, passerName: passer.name, players, all, lineX, byBall,
      defender: { name: second.p.name, x: second.d.x, y: second.d.y }, deflect: 0,
    };
  }

  // Retorna true se marcou impedimento
  function checkOffside(toucher, byKick) {
    const set = S.offsideSet;
    if (!set || toucher.id === set.passer) return false;
    if (toucher.team === set.team) {
      if (set.players.has(toucher.id)) { callOffside(toucher, set); return true; }
      if (varPhantomOffside(toucher, set)) return true;   // evento VAR: o bot "erra" e marca impedimento
      return false;   // companheiro em posição legal: o lance segue (ele vira o novo passador)
    }
    if (!set.players.size) { S.offsideSet = null; return false; }   // ninguém impedido: adversário tocou, zera
    // Adversário: chute = jogada deliberada (zera); toque rápido = desvio/defesa (não zera)
    if (byKick || ++set.deflect > 8) S.offsideSet = null;
    return false;
  }

  function callOffside(toucher, set) {
    S.offsideSet = null;
    const at = set.players.get(toucher.id);
    const meters = (Math.abs(at.x - set.lineX) * UNITS_TO_M).toFixed(2).replace(".", ",");
    const ref = set.byBall ? "a bola" : `${set.defender.name} (penúltimo defensor)`;
    alert(`[🚩] IMPEDIMENTO de ${toucher.name}!`);
    emit("offside", toucher);
    info(`[📏] Linha amarela: ${ref}. Linha vermelha: ${toucher.name}, ${meters} m à frente no passe de ${set.passerName}.`);
    showOffsideLines(set.lineX, at.x, set.byBall ? null : set.defender, at);
    // Tiro livre onde a infração aconteceu (onde ele tocou na bola)
    const ball = room.getDiscProperties(BALL);
    const x = clamp(ball.x, -FIELD.x + 20, FIELD.x - 20);
    const y = clamp(ball.y, -FIELD.y + 20, FIELD.y - 20);
    startRestart("freekick", other(toucher.team), x, y);
    showTemp(toucher.id, "🏁", 240);
    // A pausa (para todo mundo ver as linhas) começa quando as linhas terminam de crescer: ver showOffsideLines
  }

  function startOffsidePause() {
    if (CONFIG.offsidePauseSeconds <= 0 || S.pausedBy != null || S.ended) return;
    S.pausedBy = "offside";
    room.pauseGame(true);
    clearTimeout(offsideTimer);
    offsideTimer = setTimeout(() => {
      offsideTimer = null;
      if (S.pausedBy === "offside") room.pauseGame(false);
    }, CONFIG.offsidePauseSeconds * 1000);
  }
  let offsideTimer = null;

  // ---------- Animação: linhas amarela e vermelha + "fantasmas" dos jogadores ----------
  // Discos e linhas extras adicionados ao mapa (ver addOffsideDrawing).
  const OFF_ANIM_TICKS = 150;   // linhas ficam mais 2,5s depois que o jogo volta
  function hideOffsideLines() {
    stopAnim("offsideYellow");
    stopAnim("offsideRed");
    for (let i = OFF.first; i <= OFF.last; i++) room.setDiscProperties(i, { x: 9999, y: 9999, xspeed: 0, yspeed: 0 });
    S.offsideAnim = null;
  }
  // Mesma animação da recriação de golaço: fantasmas brancos e as linhas crescendo de um lado ao outro do campo
  function showOffsideLines(yellowX, redX, defPos, offPos, onDone = startOffsidePause) {
    S.offsideAnim = { ticks: 0 };
    if (defPos) room.setDiscProperties(OFF.ghostYellow, { x: defPos.x, y: defPos.y, radius: 15, color: WHITE });
    room.setDiscProperties(OFF.ghostRed, { x: offPos.x, y: offPos.y, radius: 15, color: WHITE });
    for (const [top, x] of [[OFF.yellow, yellowX], [OFF.red, redX]]) {
      room.setDiscProperties(top, { x, y: -FIELD.y });
      room.setDiscProperties(top + 1, { x, y: -FIELD.y });
    }
    // As linhas crescem de um lado ao outro do campo; quando terminam, o jogo pausa por alguns segundos
    glide("offsideYellow", OFF.yellow + 1, { x: yellowX, y: -FIELD.y }, { x: yellowX, y: FIELD.y }, LINE_ANIM_FRAMES);
    glide("offsideRed", OFF.red + 1, { x: redX, y: -FIELD.y }, { x: redX, y: FIELD.y }, LINE_ANIM_FRAMES, onDone);
  }
  function offsideAnimTick() {
    const a = S.offsideAnim;
    if (a && ++a.ticks > OFF_ANIM_TICKS) hideOffsideLines();
  }

  // ===================== xG (EXPECTATIVA DE GOL) E RECRIAÇÃO DE GOLAÇOS =====================
  // Todo chute ao gol ganha um xG (chance de virar gol), calculado no momento do chute:
  //   - base: distância e ângulo do gol (quanto do gol o chutador "enxerga");
  //   - cada defensor dentro do triângulo bola → traves diminui a chance;
  //   - goleiro dentro do triângulo diminui; goleiro fora do gol (ou sem goleiro) aumenta;
  //   - força do chute (powershot/barra) aumenta.
  // Pênalti tem xG fixo (CONFIG.penaltyXg).
  // Golaço (de fora da área com o power no vermelho) e gol de pênalti são recriados no campo:
  // bola, chutador, defensores e goleiro na posição do chute + linha do chute, e uma pausa curta.
  const SHOT_MAX_DIST = 1700;          // mais longe que isso não conta como chute ao gol
  const RED_POWER_RESTART = 0.85;      // barra acima disso = vermelho
  const RED_POWER_CHARGE = 0.99;       // powershot a 100% = bola vermelha

  function pointInTriangle(px, py, a, b, c) {
    const s = (x1, y1, x2, y2, x3, y3) => (x1 - x3) * (y2 - y3) - (x2 - x3) * (y1 - y3);
    const d1 = s(px, py, a.x, a.y, b.x, b.y), d2 = s(px, py, b.x, b.y, c.x, c.y), d3 = s(px, py, c.x, c.y, a.x, a.y);
    const neg = d1 < 0 || d2 < 0 || d3 < 0, pos = d1 > 0 || d2 > 0 || d3 > 0;
    return !(neg && pos);
  }

  function computeXg(ball, team, opponents, keeperId, kind, speed) {
    if (kind === "penalty") return { xg: CONFIG.penaltyXg, blockers: 0, keeper: "pênalti" };
    const goalX = ATTACK_DIR[team] * FIELD.x;
    const dist = Math.hypot(goalX - ball.x, ball.y);
    const a1 = Math.atan2(-GOAL_Y - ball.y, goalX - ball.x), a2 = Math.atan2(GOAL_Y - ball.y, goalX - ball.x);
    let angle = Math.abs(a2 - a1);
    if (angle > Math.PI) angle = 2 * Math.PI - angle;
    let odds = Math.exp(-0.2 + 1.2 * angle - 0.12 * dist * UNITS_TO_M);   // base: ângulo e distância (em metros)
    const tri = [{ x: ball.x, y: ball.y }, { x: goalX, y: -GOAL_Y }, { x: goalX, y: GOAL_Y }];
    let blockers = 0, keeper = "sem goleiro";
    for (const o of opponents) {
      const inside = pointInTriangle(o.x, o.y, tri[0], tri[1], tri[2]);
      if (o.id === keeperId) {
        if (inside) { odds *= 0.7; keeper = "bem posicionado"; }
        else if (Math.hypot(o.x - goalX, o.y) > 300) { odds *= 2; keeper = "fora do gol"; }
        else { odds *= 1.3; keeper = "fora do ângulo"; }
      } else if (inside) {
        blockers++;
        odds *= 0.6;
      }
    }
    if (keeper === "sem goleiro") odds *= 2.5;
    odds *= clamp(speed / 12, 0.6, 2);
    return { xg: clamp(odds / (1 + odds), 0.01, 0.97), blockers, keeper };
  }

  // Chamado em todo chute (depois do impulso). ctx: { kind, power, charge }
  function recordShot(p, ctx) {
    const side = ATTACK_DIR[p.team], goalX = side * FIELD.x;
    const b = room.getDiscProperties(BALL);
    if (!b || Math.hypot(goalX - b.x, b.y) > SHOT_MAX_DIST) return;
    // Precisa estar indo em direção ao gol (escanteio e pênalti sempre contam: o escanteio curva)
    if (ctx.kind !== "corner" && ctx.kind !== "penalty") {
      if (b.xspeed * side < 0.5) return;
      const yAtGoal = b.y + b.yspeed * (goalX - b.x) / b.xspeed;
      if (Math.abs(yAtGoal) > GOAL_Y + 120) return;
    }
    const keeperId = gk[other(p.team)];
    const opponents = teamPlayers(other(p.team)).map((o) => {
      const d = room.getPlayerDiscProperties(o.id);
      return d && { id: o.id, x: d.x, y: d.y };
    }).filter(Boolean);
    const me = room.getPlayerDiscProperties(p.id);
    const speed = Math.hypot(b.xspeed, b.yspeed);
    const res = computeXg(b, p.team, opponents, keeperId, ctx.kind, speed);
    const yGoal = b.xspeed * side > 0.1 ? b.y + b.yspeed * (goalX - b.x) / b.xspeed : Infinity;
    const onTarget = ctx.kind !== "corner" && Math.abs(yGoal) <= GOAL_Y + 5;   // escanteio: só se entrar
    const red = ctx.kind === "open" ? ctx.charge >= RED_POWER_CHARGE : (ctx.power != null && ctx.power >= RED_POWER_RESTART);
    S.lastShot = {
      kicker: p.id, name: p.name, team: p.team, kind: ctx.kind, tick: S.tick, red,
      outside: !inOwnBox(other(p.team), b.x, b.y),
      distM: Math.hypot(goalX - b.x, b.y) * UNITS_TO_M,
      ball: { x: b.x, y: b.y }, shooter: me ? { x: me.x, y: me.y } : null,
      opponents, keeperId, onTarget, ...res,
    };
    S.xg[p.team] += res.xg;
  }

  // ---------- Recriação do lance ----------
  // Tudo em branco: bola, chutador, defensores e goleiro na posição do chute,
  // e uma linha branca que cresce da bola até onde ela entrou no gol.
  let replayTimer = null;
  const WHITE = 0xFFFFFF;

  function showShotScene(shot, end) {
    room.setDiscProperties(XG.ball, { x: shot.ball.x, y: shot.ball.y, radius: 8, color: WHITE });
    if (shot.shooter) room.setDiscProperties(XG.shooter, { x: shot.shooter.x, y: shot.shooter.y, radius: 15, color: WHITE });
    for (let i = 0; i < XG.othersCount; i++) {
      const o = shot.opponents[i];
      if (o) room.setDiscProperties(XG.others + i, { x: o.x, y: o.y, radius: 15, color: WHITE });
      else room.setDiscProperties(XG.others + i, { x: 9999, y: 9999 });
    }
    S.sceneVisible = true;
    S.sceneLine = { a: { x: shot.ball.x, y: shot.ball.y }, b: { x: end.x, y: end.y } };
    animateShotLine();
  }

  // A linha começa na bola e vai crescendo até o gol (durante a comemoração do gol)
  function animateShotLine() {
    const line = S.sceneLine;
    if (!line) return;
    const { a, b } = line;
    room.setDiscProperties(XG.lineA, { x: a.x, y: a.y });
    glide("shotLine", XG.lineB, a, b, LINE_ANIM_FRAMES);
  }

  function hideShotScene() {
    if (!S.sceneVisible) return;
    stopAnim("shotLine");
    for (let i = XG.first; i <= XG.last; i++) room.setDiscProperties(i, { x: 9999, y: 9999, xspeed: 0, yspeed: 0 });
    S.sceneVisible = false;
    S.sceneLine = null;
  }

  function startReplayPause() {
    if (CONFIG.replayPauseSeconds <= 0 || S.pausedBy != null || S.ended) { hideShotScene(); return; }
    S.pausedBy = "replay";
    room.pauseGame(true);
    // Na pausa a animação não anda (o jogo parado não tem frames): a linha fica completa
    stopAnim("shotLine");
    if (S.sceneLine) room.setDiscProperties(XG.lineB, { x: S.sceneLine.b.x, y: S.sceneLine.b.y, xspeed: 0, yspeed: 0 });
    clearTimeout(replayTimer);
    replayTimer = setTimeout(() => {
      replayTimer = null;
      if (S.pausedBy === "replay") room.pauseGame(false);
    }, CONFIG.replayPauseSeconds * 1000);
  }
  const pct = (x) => `${Math.round(x * 100)}%`;
  const fmtXg = (x) => x.toFixed(2).replace(".", ",");

  // ===================== VAR (evento aleatório) =====================
  // De vez em quando o bot ERRA DE PROPÓSITO uma decisão que dá para corrigir, e o VAR revisa:
  //   - impedimento que não existiu (o jogador recebeu em posição legal);
  //   - lateral para o time errado;
  //   - escanteio no lugar de tiro de meta (ou o contrário).
  // A decisão errada vale normalmente por alguns segundos (o jogo segue). Aí o VAR chama o lance:
  // o jogo para onde estiver, pausa para a revisão (só mensagens, sem desenho no campo) e a decisão certa é aplicada
  // no lugar original do lance (mesmo que a cobrança errada já tenha sido batida).
  // Sorteio: UMA vez por partida (CONFIG.varChancePerMatch), com um momento sorteado do jogo;
  // a primeira decisão que dá para errar depois desse momento sai errada.
  // (Gol não dá para anular: o Haxball não deixa mudar o placar. Se sair gol antes do VAR, a decisão fica.)
  let varTimer = null;

  function scheduleVar() {
    S.varAt = null;
    if (!CONFIG.var || !CONFIG.randomEvents || Math.random() >= CONFIG.varChancePerMatch) return;
    const first = 60 * 60, last = Math.max(first, (CONFIG.matchMinutes - 1) * 60 * 60);
    S.varAt = Math.floor(first + Math.random() * (last - first));
  }

  function varRoll() {
    if (!CONFIG.var || S.var) return false;
    if (S.forceVar) { S.forceVar = false; return true; }
    if (S.varAt != null && S.tick >= S.varAt) { S.varAt = null; return true; }   // o VAR desta partida
    return false;
  }

  // review: { verdict: string, fix: () => void }
  function startVar(review) {
    review.callAt = S.tick + CONFIG.varDelaySeconds * 60;   // a decisão errada vale por alguns segundos
    S.var = review;
  }

  // A cada frame: chegou a hora do VAR chamar o lance?
  function varTick(ball) {
    const v = S.var;
    if (!v || v.active || S.tick < v.callAt) return;
    if (S.afterGoal || S.ended) { S.var = null; return; }
    v.active = true;
    // Para o jogo onde estiver: congela a cobrança atual ou "segura" a bola onde ela está
    if (S.restart) S.restart.frozen = true;
    else S.restart = { kind: "var", team: 0, x: ball.x, y: ball.y, frozen: true, warned: {} };
    room.setDiscProperties(BALL, { xspeed: 0, yspeed: 0 });
    alert("[📺] VAR: o árbitro de vídeo chamou o lance para revisão...");
    startVarPause();
  }

  function startVarPause() {
    if (!S.var) return;
    if (S.pausedBy != null || S.ended) return finishVar();
    S.pausedBy = "var";
    room.pauseGame(true);
    clearTimeout(varTimer);
    varTimer = setTimeout(() => {
      varTimer = null;
      if (S.pausedBy === "var") room.pauseGame(false);
    }, CONFIG.varPauseSeconds * 1000);
  }

  function finishVar() {
    const v = S.var;
    if (!v) return;
    S.var = null;
    alert(v.verdict);
    v.fix();
  }

  // Lateral / escanteio / tiro de meta: decide errado e chama o VAR. Retorna true se usou o VAR.
  function varWrongRestart(kind, team, x, y, wrongKind, wrongTeam, wrongX, wrongY, ball) {
    const last = S.touches[0];
    if (!last || !varRoll()) return false;
    startRestart(wrongKind, wrongTeam, wrongX, wrongY);
    const label = RESTART_LABEL[kind];
    startVar({
      verdict: `[📺] VAR: a bola saiu depois de tocar em ${last.name} (${TEAM_NAME[last.team]}). ` +
        `Decisão revertida: ${label.toLowerCase()} para o ${TEAM_NAME[team]} ${TEAM_ICON[team]}.`,
      fix: () => startRestart(kind, team, x, y),
    });
    return true;
  }

  // Impedimento que não existiu. Retorna true se usou o VAR.
  function varPhantomOffside(toucher, set) {
    const pos = set.all && set.all.get(toucher.id);
    if (!pos || pos.x * ATTACK_DIR[toucher.team] <= 0 || !varRoll()) return false;
    S.offsideSet = null;
    alert(`[🚩] IMPEDIMENTO de ${toucher.name}!`);
    const ball = room.getDiscProperties(BALL);
    const x = clamp(ball.x, -FIELD.x + 20, FIELD.x - 20), y = clamp(ball.y, -FIELD.y + 20, FIELD.y - 20);
    startRestart("freekick", other(toucher.team), x, y);
    const meters = (Math.abs(pos.x - set.lineX) * UNITS_TO_M).toFixed(2).replace(".", ",");
    startVar({
      verdict: `[📺] VAR: ${toucher.name} estava em posição LEGAL (${meters} m atrás da linha). ` +
        `Decisão revertida: tiro livre para o ${TEAM_NAME[toucher.team]} ${TEAM_ICON[toucher.team]}.`,
      fix: () => startRestart("freekick", toucher.team, x, y),
    });
    return true;
  }

  // ===================== FALTAS =====================
  // Só vale em disputa de bola: um adversário colado no corpo de quem está com a bola,
  // SEM tocar na bola, por 4s seguidos = falta (agarrão, ou o portador protegendo e cavando).
  // Contato longe da bola não conta. Se o adversário encostar na bola, é disputa: zera.
  // Falta dentro da própria grande área = pênalti.
  const FOUL_GAP_TICKS = 30;          // perder o contato por menos de meio segundo não zera
  const FOUL_BALL_RANGE = 70;         // bola até ~2 m do portador ainda é disputa
  const WALL_DIST = 314;              // 9,15 m em unidades do mapa

  function inOwnBox(team, x, y) {
    const side = team === RED ? -1 : 1;   // Red defende o lado esquerdo
    return Math.abs(y) <= BOX.y && x * side >= BOX.x0;
  }

  function foulTick(ball) {
    if (!CONFIG.fouls) return;
    // Quem está com a bola: o último a tocar nela, enquanto a bola estiver perto dele
    // (se a bola escapar do pé enquanto ele é segurado, a disputa continua)
    const last = S.touches[0];
    let carrier = null;
    const discs = {};
    for (const p of room.getPlayerList()) {
      if (p.team === 0) continue;
      const d = room.getPlayerDiscProperties(p.id);
      if (!d) continue;
      discs[p.id] = { p, d };
      const dist = Math.hypot(d.x - ball.x, d.y - ball.y) - d.radius - ball.radius;
      if (last && p.id === last.id && dist < FOUL_BALL_RANGE) carrier = p;
      // Adversário do portador tocou na bola: é disputa, a contagem zera
      if (S.foul && dist < 4 && p.team !== S.foul.team) S.foul = null;
    }
    const f = S.foul;
    if (!carrier) {
      if (f && S.tick - f.lastSeen > FOUL_GAP_TICKS) S.foul = null;
      return;
    }
    const c = discs[carrier.id].d;
    let fouler = null;
    for (const id in discs) {
      const { p, d } = discs[id];
      if (p.team === carrier.team) continue;
      const toCarrier = Math.hypot(d.x - c.x, d.y - c.y) - d.radius - c.radius;
      const toBall = Math.hypot(d.x - ball.x, d.y - ball.y) - d.radius - ball.radius;
      if (toBall < 4) { S.foul = null; return; }          // adversário na bola: disputa legítima
      if (toCarrier < 3) fouler = p;
    }
    if (!fouler) {
      if (f && S.tick - f.lastSeen > FOUL_GAP_TICKS) S.foul = null;
      return;
    }
    if (!f || f.carrier !== carrier.id || f.fouler !== fouler.id || S.tick - f.lastSeen > FOUL_GAP_TICKS) {
      S.foul = { carrier: carrier.id, team: carrier.team, fouler: fouler.id, start: S.tick, lastSeen: S.tick, warned: false };
      return;
    }
    f.lastSeen = S.tick;
    const held = S.tick - f.start;
    if (!f.warned && held >= CONFIG.foulSeconds * 30) { f.warned = true; showTemp(fouler.id, "⚠️", 150); }
    if (held >= CONFIG.foulSeconds * 60) {
      S.foul = null;
      callFoul(fouler, carrier, c);
    }
  }

  function callFoul(fouler, carrier, at) {
    const team = carrier.team;
    showTemp(fouler.id, "🚨", 240);
    const isPenalty = inOwnBox(fouler.team, at.x, at.y);
    emit("foul", fouler, carrier, isPenalty);
    if (isPenalty) {
      alert(`[🚨] PÊNALTI! Falta de ${fouler.name} em ${carrier.name} dentro da área.`);
      startRestart("penalty", team, ATTACK_DIR[team] * PENALTY_X, 0, { taker: carrier.id });
      return;
    }
    alert(`[🚨] FALTA de ${fouler.name} em ${carrier.name}! Tiro livre para o ${TEAM_NAME[team]} ${TEAM_ICON[team]}.`);
    const x = clamp(at.x, -FIELD.x + 20, FIELD.x - 20);
    const y = clamp(at.y, -FIELD.y + 20, FIELD.y - 20);
    startRestart("freekick", team, x, y);
  }

  // ---------- Pênalti ----------
  // Só o goleiro e quem sofreu o pênalti ficam na área. O mapa já tem "cercados" invisíveis:
  //   - contorno de cada grande área + meia-lua: c0 (área da esquerda) e c1 (área da direita);
  //   - linha na boca de cada gol, em x = ±1785: c3 (gol da esquerda) e c2 (gol da direita).
  // Quem tem o bit do cercado no cGroup bate nessas linhas. Então:
  //   - os outros jogadores ganham o bit da área (não entram); quem estava dentro é posto fora;
  //   - o goleiro ganha o bit da linha do gol e fica preso entre a linha e a rede (anda só para os lados).
  // Tudo volta ao normal no chute (ou se a cobrança acabar de outro jeito).
  const PENALTY_RUNUP = 150;      // distância do cobrador até a bola no começo
  const PENALTY_BAR_MARK = 0.3;   // posição do ponto travado na barra (parte verde). A força real é CONFIG.penaltyPower.

  function setupPenalty(team, takerId) {
    const side = ATTACK_DIR[team];                       // lado do gol atacado
    const F = room.CollisionFlags;
    const boxBit = side > 0 ? F.c1 : F.c0;
    const lineBit = side > 0 ? F.c2 : F.c3;
    const keeper = gk[other(team)];
    const changed = [];
    for (const p of room.getPlayerList()) {
      if (p.team === 0) continue;
      const base = p.team === RED ? F.red : F.blue;
      if (p.id === keeper) {
        room.setPlayerDiscProperties(p.id, { x: side * 1800, y: 0, xspeed: 0, yspeed: 0, cGroup: base | lineBit });
        changed.push({ id: p.id, base });
        continue;
      }
      if (p.id === takerId) {
        // Cobrador atrás da bola, de frente para o gol, pronto para a corrida
        room.setPlayerDiscProperties(p.id, { x: side * (PENALTY_X - PENALTY_RUNUP), y: 0, xspeed: 0, yspeed: 0 });
        info("[🥅] Pênalti: corra DIRETO para a bola e chute. Parar ou voltar antes de tocar nela (paradinha) anula a cobrança.", p.id);
        continue;
      }
      const d = room.getPlayerDiscProperties(p.id);
      const inBox = d && Math.abs(d.y) <= BOX.y + 20 && d.x * side >= BOX.x0 - 20;
      const inArc = d && Math.hypot(d.x - side * PENALTY_X, d.y) < RESTART_RADIUS + 20;   // meia-lua (9,15 m da marca)
      if (inBox || inArc) {
        // estava na área ou na meia-lua: vai para fora dos dois, na mesma altura
        const y = clamp(d.y, -BOX.y, BOX.y);
        const x = Math.abs(y) < 330 ? PENALTY_X - RESTART_RADIUS - 30 : BOX.x0 - 30;
        room.setPlayerDiscProperties(p.id, { x: side * x, y, xspeed: 0, yspeed: 0 });
      }
      room.setPlayerDiscProperties(p.id, { cGroup: base | boxBit });
      changed.push({ id: p.id, base });
    }
    S.penaltySetup = changed;
    if (keeper == null) info("[🧤] O time que defende está sem goleiro (!gk).");
  }

  // Corrida do pênalti: depois que o cobrador começa a correr para a bola, tem que ir direto até tocar nela.
  // Parar ou andar para trás no meio do caminho = paradinha: pênalti anulado, tiro de meta para quem defende.
  // Antes de começar a corrida ele pode esperar parado; depois de tocar na bola, pode voltar normalmente.
  const RUN_START_SPEED = 1.0;    // velocidade em direção à bola que conta como "começou a correr"
  const RUN_STOP_SPEED = 0.6;     // abaixo disso = parou
  function penaltyRunTick(r, ball) {
    if (r.taker == null || r.runDone) return false;
    const d = room.getPlayerDiscProperties(r.taker);
    if (!d) return false;
    const dx = ball.x - d.x, dy = ball.y - d.y, dist = Math.hypot(dx, dy);
    if (dist - d.radius - ball.radius < 4) { r.runDone = true; return false; }   // tocou na bola: liberado
    const toward = (d.xspeed * dx + d.yspeed * dy) / dist;
    if (!r.runStarted) {
      if (toward > RUN_START_SPEED) r.runStarted = true;
      return false;
    }
    if (Math.hypot(d.xspeed, d.yspeed) < RUN_STOP_SPEED || toward < 0.3) {
      const def = other(r.team);
      const name = (room.getPlayerList().find((p) => p.id === r.taker) || {}).name || "O cobrador";
      if (S.shootout) { shootoutResult(false, `PARADINHA de ${name}`); return true; }
      alert(`[🚫] PARADINHA! ${name} parou antes de chutar. Pênalti anulado: tiro de meta para o ${TEAM_NAME[def]} ${TEAM_ICON[def]}.`);
      startRestart("goalkick", def, Math.sign(r.x) * GOALKICK_X, 0);
      return true;
    }
    return false;
  }

  function clearPenaltySetup() {
    if (!S.penaltySetup) return;
    for (const c of S.penaltySetup) room.setPlayerDiscProperties(c.id, { cGroup: c.base });
    S.penaltySetup = null;
  }

  // Raio do círculo do tiro livre: 9,15 m, mas sem empurrar o goleiro para dentro do gol
  function freekickRadius(team, x, y) {
    const goalX = ATTACK_DIR[team] * FIELD.x;
    const toGoal = Math.hypot(goalX - x, Math.max(0, Math.abs(y) - GOAL_Y));
    return Math.round(clamp(toGoal - 60, 120, WALL_DIST));
  }

  // ===================== DISPUTA DE PÊNALTIS =====================
  // Partida empatada no fim: disputa de pênaltis, reaproveitando a cobrança de pênalti normal
  // (cobrador atrás da bola, goleiro preso na linha, força fixa, 7 s, sem paradinha).
  //   - Cada time tem uma fila de batedores: quem jogou melhor na partida (maior nota) bate primeiro;
  //     o goleiro fica por último.
  //   - 5 cobranças para cada lado, alternando (moeda decide quem começa). Acaba antes se um time
  //     não tiver mais como alcançar o outro. Empatou nas 5: alternadas (morte súbita), a fila continua.
  //   - Cada time bate no gol que atacou na partida. Em campo ficam só o cobrador e o goleiro que defende;
  //     os outros vão para o spec e voltam para o time quando chega a vez deles (e todos no fim).
  //   - Durante a disputa a bola não marca gol para o Haxball (o placar da partida não muda):
  //     o script vê se ela passou da linha entre as traves.
  //   - Valem: gol direto, rebote no goleiro/trave que entra. Não valem: segundo toque do cobrador,
  //     paradinha, passar do tempo.
  // Nota de quem jogou melhor: vem da extensão de estatísticas, se estiver ligada;
  // sem ela, uma conta simples com gols e assistências.
  function playerRating(p, isGk) {
    if (X11.rating) {
      try { return X11.rating(p, isGk); } catch (e) { console.warn("[x11] Erro na nota da extensão:", e); }
    }
    const s = S.stats[p.name] || { g: 0, a: 0, gc: 0 };
    return clamp(6 + s.g + 0.7 * s.a - 0.8 * s.gc, 1, 10);
  }
  const fmtNota = (x) => x.toFixed(1).replace(".", ",");

  function shootoutOrder(team) {
    return teamPlayers(team).map((p) => {
      const isGk = gk[team] === p.id;
      return { id: p.id, name: p.name, isGk, nota: playerRating(p, isGk) };
    }).sort((a, b) => (a.isGk - b.isGk) || (b.nota - a.nota));
  }

  function startShootout() {
    if (S.restart) endRestart(null);
    S.lastPlay = false;
    S.var = null; S.curve = null; S.throwCheck = null; S.foul = null;
    S.holder = null; S.holdTicks = 0; S.charge = 0;
    resetStamina();
    hideOffsideLines();
    const order = { [RED]: shootoutOrder(RED), [BLUE]: shootoutOrder(BLUE) };
    const first = Math.random() < 0.5 ? RED : BLUE;
    const ball = room.getDiscProperties(BALL);
    S.shootout = {
      order, idx: { [RED]: 0, [BLUE]: 0 }, goals: { [RED]: 0, [BLUE]: 0 }, kicks: { [RED]: 0, [BLUE]: 0 },
      history: { [RED]: [], [BLUE]: [] }, turn: first, phase: "next", nextAt: S.tick + 240,
      ballGroup: ball.cGroup, winner: null,
      roster: { [RED]: teamPlayers(RED).map((p) => p.id), [BLUE]: teamPlayers(BLUE).map((p) => p.id) },
    };
    // A bola deixa de ser "score": o Haxball não conta gol (e não reinicia o jogo) durante a disputa
    room.setDiscProperties(BALL, { cGroup: ball.cGroup & ~room.CollisionFlags.score, xspeed: 0, yspeed: 0 });
    const sc = room.getScores();
    alert(`[🥅] Fim do tempo normal: Red ${sc.red} x ${sc.blue} Blue. DISPUTA DE PÊNALTIS!`);
    const fila = (t) => order[t].map((o, i) => `${i + 1}. ${o.name}${o.isGk ? " (GK)" : ` ${fmtNota(o.nota)}`}`).join("  ");
    info(`[📋] Fila do Red 🔴 (melhores primeiro): ${fila(RED)}`);
    info(`[📋] Fila do Blue 🔵 (melhores primeiro): ${fila(BLUE)}`);
    info(`[🪙] Moeda: o ${TEAM_NAME[first]} ${TEAM_ICON[first]} começa. Cada time bate no gol que atacou.`);
    info("[👀] Em campo ficam só o cobrador e o goleiro. Quem não está batendo espera no spec e volta na sua vez.");
  }

// Quem ainda está na sala, na ordem da fila. Quem o admin colocar no time durante a disputa entra no fim.
function shootoutQueue(team) {
  const so = S.shootout;
  for (const p of teamPlayers(team)) {
    if (!so.roster[team].includes(p.id)) {
      so.roster[team].push(p.id);
      so.roster[other(team)] = so.roster[other(team)].filter((id) => id !== p.id);
      so.order[other(team)] = so.order[other(team)].filter((o) => o.id !== p.id);
    }
    if (!so.order[team].some((o) => o.id === p.id)) so.order[team].push({ id: p.id, name: p.name, isGk: false, nota: 0 });
  }
  return so.order[team].filter((o) => so.roster[team].includes(o.id) && room.getPlayer(o.id) && !afk.has(o.id));
}

  // Deixa em campo só quem participa da cobrança; o resto vai para o spec
  function shootoutLineup(taker, team, keeper) {
    const so = S.shootout;
    for (const t of [RED, BLUE]) {
      for (const id of so.roster[t]) {
        const p = room.getPlayer(id);
        if (!p) continue;
        const want = id === taker ? team : id === keeper ? t : 0;
        if (p.team !== want) room.setPlayerTeam(id, want);
      }
    }
  }

// Fim da disputa: todo mundo volta para o seu time
function shootoutRestoreTeams() {
  const so = S.shootout;
  for (const t of [RED, BLUE]) {
    for (const id of so.roster[t]) {
      const p = room.getPlayer(id);
      if (p && p.team !== t && !afk.has(id)) room.setPlayerTeam(id, t);
    }
  }
}

  function nextShootoutKick() {
    const so = S.shootout;
    const t = so.turn;
    const queue = shootoutQueue(t);
    if (!queue.length) return finishShootout(teamPlayers(other(t)).length ? other(t) : null);
    const taker = queue[so.idx[t] % queue.length];
    so.idx[t]++;
    so.taker = taker.id; so.takerName = taker.name; so.team = t;
    const keeper = gk[other(t)];
    so.keeper = keeper != null && so.roster[other(t)].includes(keeper) && room.getPlayer(keeper) ? keeper : null;
    so.keeperTouched = false;
    const n = so.kicks[t] + 1;
    const label = n <= CONFIG.shootoutKicks ? `${n}ª cobrança` : "Morte súbita";
    alert(`[🥅] ${label} do ${TEAM_NAME[t]} ${TEAM_ICON[t]}: ${taker.name}`);
    shootoutLineup(taker.id, t, so.keeper);
    // A troca de time chega na sala alguns frames depois: a cobrança começa logo em seguida
    so.phase = "lineup";
    so.nextAt = S.tick + 30;
  }

  function startShootoutKick() {
    const so = S.shootout;
    so.phase = "wait";
    startRestart("penalty", so.team, ATTACK_DIR[so.team] * PENALTY_X, 0, { taker: so.taker });
  }

  // Chute ou toque durante a disputa (substitui o onPlayerBallKick normal)
  function shootoutKick(p) {
    const so = S.shootout;
    const r = S.restart;
    if (r && r.kind === "penalty") {
      if (!r.settled) return;
      const invalid = p.id !== r.taker ? `Quem bate agora é ${so.takerName}.` : !r.unlocked ? "Espere 2 segundos antes de cobrar." : null;
      if (invalid) {
        room.setDiscProperties(BALL, { x: r.x, y: r.y, xspeed: 0, yspeed: 0 });
        return warnOnce(p, invalid);
      }
      endRestart(p);
      so.phase = "flight";
      so.flightAt = S.tick;
      return;
    }
    if (so.phase !== "flight") return;
    if (p.id === so.taker && S.tick - so.flightAt > 15) shootoutResult(false, `${p.name} tocou duas vezes na bola`);
    else if (p.id === so.keeper) so.keeperTouched = true;
  }

  // A cada frame durante a disputa
  function shootoutTick(ball) {
    const so = S.shootout;
    if (so.phase === "next" || so.phase === "done" || so.phase === "lineup") {
      if (S.tick < so.nextAt) return;
      return so.phase === "done" ? finishShootout(so.winner) : so.phase === "lineup" ? startShootoutKick() : nextShootoutKick();
    }
    if (so.phase === "wait") {
      const taker = room.getPlayer(so.taker);
      if (!taker || taker.team !== so.team) {          // cobrador saiu: o próximo da fila bate no lugar
        clearPenaltySetup();
        S.restart = null;
        info(`[🥅] ${so.takerName} saiu. O próximo da fila bate no lugar.`);
        so.phase = "next"; so.nextAt = S.tick + 60;
      }
      return;
    }
    // phase "flight": a bola foi chutada
    const side = ATTACK_DIR[so.team];
    if (ball.x * side > FIELD.x + ball.radius && Math.abs(ball.y) < GOAL_Y) return shootoutResult(true);
    if (so.keeper != null && !so.keeperTouched) {
      const k = room.getPlayerDiscProperties(so.keeper);
      if (k && Math.hypot(k.x - ball.x, k.y - ball.y) - k.radius - ball.radius < 3) so.keeperTouched = true;
    }
    const t = S.tick - so.flightAt;
    const out = Math.abs(ball.y) > FIELD.y || (ball.x * side > FIELD.x && Math.abs(ball.y) >= GOAL_Y) || ball.x * side < 0;
    if (out || (t > 30 && Math.hypot(ball.xspeed, ball.yspeed) < 0.3) || t > 300) shootoutResult(false);
  }

  function shootoutWinner() {
    const so = S.shootout, N = CONFIG.shootoutKicks, k = so.kicks, g = so.goals;
    if (k[RED] < N || k[BLUE] < N) {
      if (g[RED] > g[BLUE] + (N - k[BLUE])) return RED;      // o outro não alcança mais
      if (g[BLUE] > g[RED] + (N - k[RED])) return BLUE;
      return null;
    }
    if (k[RED] === k[BLUE] && g[RED] !== g[BLUE]) return g[RED] > g[BLUE] ? RED : BLUE;
    if (k[RED] === k[BLUE] && k[RED] >= N + SHOOTOUT_MAX_EXTRA) return "draw";   // ninguém acerta: acaba empatado
    return null;
  }
  const SHOOTOUT_MAX_EXTRA = 10;   // rodadas de morte súbita antes de desistir (time sem ninguém batendo)

  const shootoutMarks = (t) => S.shootout.history[t].map((x) => (x ? "✅" : "❌")).join("") || "—";

  // Penalidade: "por que errou" (paradinha, tempo, dois toques) ou defesa/erro normal
  function shootoutResult(scored, why) {
    const so = S.shootout;
    if (so.phase === "next" || so.phase === "done") return;
    if (S.restart) { clearPenaltySetup(); hideClock(); hidePowerBar(); parkBarrier(); S.restart = null; setPlayersWeight(PLAYER_INVMASS); }
    const t = so.team;
    so.kicks[t]++;
    if (scored) so.goals[t]++;
    so.history[t].push(scored);
    if (!scored) room.setDiscProperties(BALL, { xspeed: 0, yspeed: 0 });
    const keeper = so.keeper != null && room.getPlayer(so.keeper);
    if (scored) {
      alert(`[⚽] GOL! ${so.takerName} converte para o ${TEAM_NAME[t]} ${TEAM_ICON[t]}.`);
      showTemp(so.taker, "⚽", 180);
    } else if (why) {
      alert(`[❌] Perdeu! ${why}.`);
    } else if (so.keeperTouched && keeper) {
      alert(`[🧤] DEFENDEU! ${keeper.name} pega a cobrança de ${so.takerName}.`);
      showTemp(so.keeper, "🧤", 180);
    } else {
      alert(`[❌] Para fora! ${so.takerName} perde a cobrança.`);
    }
    info(`[🥅] Pênaltis: Red ${so.goals[RED]} ${shootoutMarks(RED)}  x  ${shootoutMarks(BLUE)} ${so.goals[BLUE]} Blue`);
    so.turn = other(t);
    so.winner = shootoutWinner();
    so.phase = so.winner ? "done" : "next";
    so.nextAt = S.tick + (so.winner ? 120 : 180);
  }

  function finishShootout(winner) {
    const so = S.shootout;
    so.winner = winner;
    so.phase = "finished";
    room.setDiscProperties(BALL, { cGroup: so.ballGroup });
    shootoutRestoreTeams();
    if (winner === "draw") {
      so.winner = null;
      alert(`[🥅] ${CONFIG.shootoutKicks + SHOOTOUT_MAX_EXTRA} cobranças para cada lado e ninguém desempatou. A partida termina empatada.`);
    } else if (winner) alert(`[🏆] ${TEAM_NAME[winner]} ${TEAM_ICON[winner]} VENCE NOS PÊNALTIS! ${so.goals[RED]} x ${so.goals[BLUE]}`);
    endMatch();
  }

  // ===================== FIM DE JOGO =====================
  function announceAddedTime() {
    S.addedTime = Math.min(CONFIG.maxAddedSeconds, Math.round(S.deadTime));
    S.regEndSent = true;
    alert(`[⏰] Tempo adicionado: ${S.addedTime} segundos. [${fmtTime(matchEnd() + S.addedTime)}]`);
  }

  function endMatch() {
    if (S.ended) return;
    const sc0 = room.getScores();
    if (CONFIG.shootout && !S.shootout && sc0.red === sc0.blue && teamPlayers(RED).length && teamPlayers(BLUE).length) {
      return startShootout();
    }
    S.ended = true;
    S.lastPlay = false;
    if (S.restart) endRestart(null);
    const sc = room.getScores();
    const so = S.shootout;
    const result = sc.red !== sc.blue ? `Vitória do ${sc.red > sc.blue ? "Red 🔴" : "Blue 🔵"}!`
      : so && so.winner ? `${TEAM_NAME[so.winner]} ${TEAM_ICON[so.winner]} venceu nos pênaltis (${so.goals[RED]} x ${so.goals[BLUE]})!`
        : "Empate!";
    alert(`[💥] Partida encerrada! Red ${sc.red} x ${sc.blue} Blue — ${result}`);
    const lines = Object.entries(S.stats)
      .filter(([, s]) => s.g || s.a || s.gc)
      .sort((a, b) => b[1].g - a[1].g || b[1].a - a[1].a)
      .map(([n, s]) => `${n}: ${s.g}G ${s.a}A${s.gc ? ` ${s.gc}GC` : ""}`);
    if (lines.length) info("[📊] " + lines.join(" | "));
    if (CONFIG.xg) info(`[📊] xG (expectativa de gols): Red ${fmtXg(S.xg[RED])} x ${fmtXg(S.xg[BLUE])} Blue`);
    emit("matchEnd", sc);
    setTimeout(() => room.stopGame(), 3000);
  }

  // ===================== EVENTOS =====================
  room.onRoomLink = (link) => console.log("Link da sala:", link);

  room.onPlayerJoin = (p) => {
    emit("join", p);
    info(`Bem-vindo, ${p.name}! Digite !ajuda para ver os comandos.`, p.id);
    if (CONFIG.firstPlayerIsAdmin && !room.getPlayerList().some((x) => x.admin)) {
      room.setPlayerAdmin(p.id, true);
    }
  };

  // Goleiro saiu da sala ou do time: pausa o jogo até alguém assumir com !gk
  function gkLeft(t, name) {
    gk[t] = null;
    if (!gameRunning()) return;
    if (S.shootout) return info(`[🧤] O goleiro do ${TEAM_NAME[t]} ${TEAM_ICON[t]} (${name}) saiu. As cobranças seguem sem goleiro.`);
    alert(`[🧤] O goleiro do ${TEAM_NAME[t]} ${TEAM_ICON[t]} (${name}) saiu. Alguém use !gk`);
    if (S.pausedBy == null && !S.ended) {
      S.pausedBy = "gk";
      room.pauseGame(true);
      info("[⏸] Jogo pausado. Ele volta sozinho quando alguém do time usar !gk.");
    } else {
      S.ready[t] = false;
    }
  }

room.onPlayerLeave = (p) => {
  admins.delete(p.id);
  afk.delete(p.id);
  for (const t of [RED, BLUE]) if (gk[t] === p.id) gkLeft(t, p.name);
};

room.onPlayerTeamChange = (p) => {
  if (afk.has(p.id) && p.team !== 0) {   // AFK não entra em time
    room.setPlayerTeam(p.id, 0);
    err(`${p.name} está AFK. Ele precisa digitar !afk para voltar.`, null);
    return;
  }
  if (S.shootout) return;      // disputa de pênaltis: o script troca os times sozinho (ver shootoutLineup)
  for (const t of [RED, BLUE]) if (gk[t] === p.id && p.team !== t) gkLeft(t, p.name);
  if (p.team !== 0 && teamPlayers(p.team).length > CONFIG.playersPerTeam) {
    room.setPlayerTeam(p.id, 0);
    err(`O ${TEAM_NAME[p.team]} já tem ${CONFIG.playersPerTeam} jogadores.`, null);
    return;
  }
  if (p.team !== 0 && S.restart && S.restart.kind !== "throw") {
    room.setPlayerDiscProperties(p.id, { invMass: PLAYER_WEIGHTLESS });
  }
};

  room.onGameStart = () => {
    S = freshState();
    emit("gameStart");
    clearTimeout(replayTimer); replayTimer = null;
    clearTimeout(varTimer); varTimer = null;
    anims = [];
    scheduleMatchEvents();
    scheduleVar();
    rainDropY = [];
    clearTimeout(offsideTimer); offsideTimer = null;
    tempAvatar = {};
    hideOffsideLines();
    parkBarrier();
    hidePowerBar();
    resetBall();
    for (const t of [RED, BLUE]) sendGkToGoal(t);
    alert(`[🤯] Começou a partida! ${CONFIG.matchMinutes} minutos.`);
    // Como na sala original: começa pausado até estar tudo pronto
    S.pausedBy = "start";
    room.pauseGame(true);
    if (CONFIG.requireGk && missingGk().length) {
      info("[👏] O jogo começa sozinho quando os dois times tiverem goleiro (!gk).");
      warnMissingGk();
    } else {
      setTimeout(autoStartIfReady, 1500);   // goleiros da partida anterior continuam
    }
  };

  room.onGameStop = () => {
    emit("gameStop");
    clearTimeout(offsideTimer); offsideTimer = null;
    clearTimeout(replayTimer); replayTimer = null;
    clearTimeout(varTimer); varTimer = null;
    anims = [];
    S.pausedBy = null;
    clearAvatars();
  };

  room.onGamePause = () => {
    if (S.pausedBy == null) S.pausedBy = "admin";   // pausa pelo botão P do admin
    if (S.pausedBy === "offside" || S.pausedBy === "replay" || S.pausedBy === "var") return;   // pausas automáticas
    S.ready = { 1: false, 2: false };
    showGkAvatars();
  };

  room.onGameUnpause = () => {
    if (CONFIG.requireGk && missingGk().length) {
      warnMissingGk();
      S.pausedBy = "gk";
      room.pauseGame(true);
      return;
    }
    const wasVar = S.pausedBy === "var";
    const wasAuto = S.pausedBy === "offside" || S.pausedBy === "replay" || wasVar;
    if (S.pausedBy === "replay") hideShotScene();
    S.pausedBy = null;
    clearAvatars();
    if (!wasAuto) info("[🆗] Jogo despausado.");
    if (wasVar) finishVar();
    const sc = room.getScores();
    if (sc && sc.time < 1) for (const t of [RED, BLUE]) sendGkToGoal(t);   // início da partida
  };

  room.onPositionsReset = () => {
    S.afterGoal = false;
    S.touches = []; S.offsideSet = null; S.exemptPasser = null;
    if (S.offsideAnim) hideOffsideLines();
    if (S.replayPending) { S.replayPending = false; if (!S.lastPlay) startReplayPause(); else hideShotScene(); }
    S.holder = null; S.holdTicks = 0; S.charge = 0;
    S.curve = null; S.outGrace = false; S.throwCheck = null;
    resetBall();
    resetStamina();
    if (matchEventActive("rain")) room.setDiscProperties(BALL, { damping: CONFIG.rainBallDamping });
    for (const t of [RED, BLUE]) sendGkToGoal(t);
    if (S.lastPlay) endMatch();
  };

  room.onPlayerBallKick = (p) => {
    if (S.shootout) return shootoutKick(p);
    // Contexto do chute para o xG (antes de a cobrança/powershot serem zerados)
    const shotCtx = {
      kind: S.restart ? S.restart.kind : "open",
      power: S.restart && S.restart.kind !== "throw" ? restartPower(S.restart) : null,
      charge: S.holder === p.id ? S.charge : 0,
    };
    if (S.restart) {
      const r = S.restart;
      if (r.frozen) {           // VAR revisando
        room.setDiscProperties(BALL, { x: r.x, y: r.y, xspeed: 0, yspeed: 0 });
        return warnOnce(p, "Aguarde: o VAR está revisando o lance.");
      }
      if (!r.settled) return;   // a bola ainda está indo para o lugar
      const invalid = p.team !== r.team ? `É cobrança do ${TEAM_NAME[r.team]}, não do seu time.`
        : (r.kind !== "throw" && !r.unlocked) ? "Espere 2 segundos antes de cobrar." : null;
      if (invalid) {
        room.setDiscProperties(BALL, { x: r.x, y: r.y, xspeed: 0, yspeed: 0 });
        return warnOnce(p, invalid);
      }
      endRestart(p);
    } else if ((stopCurve(p.id), checkOffside(p, true))) {
      return;
    } else if (S.charge > 0.005 && S.holder === p.id) {
      info(`[🎉] Powershot usado. ${Math.round(S.charge * 100)}%`);
    }
    registerTouch(p);
    S.lastKickerId = p.id;
    recordShot(p, shotCtx);
    emit("kick", p);

    // O impulso do chute já foi aplicado: volta a bola ao normal
    S.holder = null; S.holdTicks = 0; S.charge = 0;
    setBall(BALL_INVMASS, COLOR_WHITE);

    const exempt = ["throw", "corner", "goalkick"].includes(S.lastKickRestartKind);
    S.lastKickRestartKind = null;
    S.lastKick = { id: p.id };
    if (exempt) { S.offsideSet = null; S.exemptPasser = p.id; }
    else { if (S.exemptPasser !== p.id) S.exemptPasser = null; recordOffside(p); }
  };

  room.onTeamGoal = (team) => {
    S.afterGoal = true;
    if (S.var && !S.var.active) {   // o VAR ia revisar, mas saiu gol antes: não dá para anular gol
      S.var = null;
      info("[📺] VAR: o lance seguiu e terminou em gol antes da revisão. A decisão fica mantida.");
    }
    if (S.restart) endRestart(null);
    S.curve = null; S.throwCheck = null;
    S.deadTime += 10;
    const kmh = (S.prevBallSpeed * CONFIG.kmhFactor).toFixed(2);
    const sc = room.getScores();
    let [scorer, prev] = S.touches;
    // Desvio: o chute de um companheiro ia para o gol e só raspou num adversário (sem chute dele).
    // Como no futebol, o gol é de quem chutou, não gol contra.
    let deflectedBy = null;
    const ls = S.lastShot;
    if (scorer && scorer.team !== team && prev && prev.team === team && ls && ls.kicker === prev.id &&
      S.tick - ls.tick < 180 && S.lastKickerId !== scorer.id) {
      deflectedBy = scorer.name;
      scorer = prev;
      prev = S.touches.slice(2).find((t) => t.team === team && t.id !== scorer.id) || null;
    }
    alert("[🎤] GOOOOOOOL!");
    emit("goal", team, scorer, scorer && scorer.team === team && prev && prev.team === team && prev.id !== scorer.id ? prev : null, deflectedBy);
    if (!scorer) {
      info(`[🎉] Gol do ${TEAM_NAME[team]} | ${kmh} km/h`);
    } else if (scorer.team !== team) {
      stat(scorer.name).gc++;
      info(`[🎉] Gol contra de ${scorer.name} 😬 | ${kmh} km/h 🕒 ${fmtTime(sc.time)}`);
    } else {
      stat(scorer.name).g++;
      showTemp(scorer.id, "⚽", 300);
      let msg = `[🎉] Gol de ${scorer.name}` + (deflectedBy ? ` (desviou em ${deflectedBy})` : "");
      if (prev && prev.team === team && prev.id !== scorer.id) {
        stat(prev.name).a++;
        showTemp(prev.id, "👟", 300);
        msg += ` com assistência de ${prev.name}`;
      }
      const shot = S.lastShot && S.lastShot.kicker === scorer.id && S.tick - S.lastShot.tick < 400 ? S.lastShot : null;
      info(`${msg} ⚽ | ${kmh} km/h 🕒 ${fmtTime(sc.time)}` + (shot ? ` | xG ${pct(shot.xg)}` : ""));
      if (shot && CONFIG.goalReplay && (shot.kind === "penalty" || (shot.outside && shot.red))) {
        const end = room.getDiscProperties(BALL);
        showShotScene(shot, end);
        S.replayPending = true;
        if (shot.kind === "penalty") {
          alert(`[📊] Pênalti convertido por ${shot.name}! xG ${pct(shot.xg)}.`);
        } else {
          const def = shot.blockers === 0 ? "nenhum defensor no caminho"
            : shot.blockers === 1 ? "1 defensor no caminho" : `${shot.blockers} defensores no caminho`;
          alert(`[📊] GOLAÇO de ${shot.name}! Chute de ${shot.distM.toFixed(0)} m com o power no vermelho. ` +
            `Chance de gol: ${pct(shot.xg)} (${def}, goleiro ${shot.keeper}).`);
        }
      }
    }
    S.lastShot = null;
    info(`Placar: Red ${sc.red} x ${sc.blue} Blue`);
  };

  room.onGameTick = () => {
    if (S.ended) return;
    S.tick++;
    animTick();
    offsideAnimTick();
    const ball = room.getDiscProperties(BALL);
    if (!ball) return;
    if (S.shootout) {                    // disputa de pênaltis: só a cobrança (sem tempo, faltas, laterais...)
      if (S.restart) restartTick(ball);
      if (S.shootout && !S.ended) shootoutTick(ball);
      return;
    }
    trackKickTaps(ball);
    matchEventTick();
    varTick(ball);
    rainTick();
    staminaTick();
    emit("tick");
    if (S.tick % 6 === 0) updateAvatars(ball);
    S.prevBallSpeed = Math.hypot(ball.xspeed, ball.yspeed);

    if (S.restart) {
      restartTick(ball);
    } else if (!S.afterGoal) {
      if (S.throwCheck && throwCheckTick(ball)) return;
      curveTick();
      trackTouches(ball);
      if (S.restart) return;
      foulTick(ball);
      if (S.restart) return;
      checkBallOut(ball);
    }

    // Controle de tempo
    const t = room.getScores().time;
    if (!S.regEndSent && t >= matchEnd()) announceAddedTime();
    if (S.regEndSent && !S.lastPlay && t >= matchEnd() + S.addedTime) {
      S.lastPlay = true;
      S.lastPlayDeadline = t + 15;
      alert("[🔶] Última jogada da partida.");
    }
    if (S.lastPlay && (t >= S.lastPlayDeadline || S.restart)) endMatch();
  };

// Powershot: quem fica com a bola sem disputa carrega até 3 níveis (33/66/100%).
// A bola muda de cor (branca > verde > amarela > vermelha) e fica mais "leve",
// então o próximo chute sai mais forte.
const LEVEL_TICKS = Math.round(CONFIG.powershotLevelSeconds * 60);   // frames por nível (original 60 = 1 s)
const CHARGE_STEP = 1 / (75 * CONFIG.powershotLevelSeconds);          // velocidade de transição entre níveis (original 1/75)
function trackTouches(ball) {
  let closest = null, closestDist = Infinity, contested = false;
  for (const p of room.getPlayerList()) {
    if (p.team === 0 || !p.position) continue;
    const d = room.getPlayerDiscProperties(p.id);
    const dist = Math.hypot(d.x - ball.x, d.y - ball.y) - d.radius - ball.radius;
    if (dist >= 4 && S.lastKick.id === p.id) S.lastKick.id = null;   // desgrudou da bola depois do chute
    if (dist < 4) {
      stopCurve(p.id);
      if (checkOffside(p, false)) return;
      registerTouch(p);
      if (S.exemptPasser != null && S.exemptPasser !== p.id) S.exemptPasser = null;
      // Toque com o corpo também é "jogar a bola": atualiza a foto do impedimento
      // (menos logo depois do próprio chute, que já tirou a foto certa)
      const justKicked = S.lastKick.id === p.id;
      if (!justKicked && (!S.offsideSet || S.offsideSet.team === p.team)) recordOffside(p);
    }
    if (dist < 10) {
      if (closest && closest.team !== p.team) contested = true;
      if (dist < closestDist) { closest = p; closestDist = dist; }
    }
  }
  if (!CONFIG.powershot) return;
  if (closest && !contested) {
    if (S.holder === closest.id) S.holdTicks++;
    else { S.holder = closest.id; S.holdTicks = 0; S.charge = 0; }
    const target = Math.min(3, Math.floor(S.holdTicks / LEVEL_TICKS)) / 3;
    if (S.charge < target) S.charge = Math.min(target, S.charge + CHARGE_STEP);
  } else {
    S.holder = null; S.holdTicks = 0; S.charge = 0;
  }
  setBall(BALL_INVMASS + (BALL_MAX_INVMASS - BALL_INVMASS) * S.charge, powerColor(S.charge));
}

// ===================== COMANDOS =====================
const COMMANDS = {
  ajuda(p) {
    info("Comandos: !gk  !p (pausar; pausado, os 2 goleiros dão !p para voltar)  !up  !lado  !centro  !placar  !xg  !afk  !afks  |  t <mensagem> = chat do time", p.id);
    if (isAdmin(p)) info("Admin: !penalti  !evento chuva/stamina/vento/perfeita/var/fim  !stamina on/off  !eventos on/off  !faltas on/off  !impedimento on/off  !powershot on/off  !duracao <min>  !reiniciar  (tecla P despausa)", p.id);
  },
  help(p) { COMMANDS.ajuda(p); },

    gk(p) {
      if (S.shootout) return err("Na disputa de pênaltis não dá para trocar o goleiro.", p.id);
      if (p.team === 0) return err("Entre em um time primeiro.", p.id);
      gk[p.team] = p.id;
      sendGkToGoal(p.team);
      info(`[✅] ${p.name} é o goleiro do ${TEAM_ICON[p.team]} ${TEAM_NAME[p.team]}`);
      if (S.pausedBy) showGkAvatars();
      autoStartIfReady();
    },

    p(p) {
      if (p.team === 0) return err("Só jogadores podem pausar.", p.id);
      if (!gameRunning()) return err("Não há partida em andamento.", p.id);
      if (S.pausedBy != null) return gkReady(p);
      if (S.pauses[p.team] >= CONFIG.pausesPerTeam && !isAdmin(p)) {
        return err(`O ${TEAM_NAME[p.team]} já usou as ${CONFIG.pausesPerTeam} pausas.`, p.id);
      }
      S.pauses[p.team]++;
      S.pausedBy = p.team;
      room.pauseGame(true);
      alert(`[⏸] ${p.name} pausou o jogo (${S.pauses[p.team]}/${CONFIG.pausesPerTeam} do ${TEAM_NAME[p.team]}). Para voltar, os dois goleiros digitam !p.`);
    },

    up(p) {
      if (S.pausedBy == null) return err("O jogo não está pausado.", p.id);
      const teamPause = S.pausedBy === RED || S.pausedBy === BLUE;
      if (!isAdmin(p) && !(teamPause && p.team === S.pausedBy)) {
        return err(teamPause ? "Só o time que pausou (ou um admin) pode despausar." : "Só um admin pode despausar.", p.id);
      }
      room.pauseGame(false);
    },
    unp(p) { COMMANDS.up(p); },

    lado(p) { moveGoalKick(p, "lado"); },
    centro(p) { moveGoalKick(p, "centro"); },

    placar(p) {
      const sc = room.getScores();
      if (!sc) return info("Nenhuma partida em andamento.", p.id);
      info(`Red ${sc.red} x ${sc.blue} Blue — ${fmtTime(sc.time)} de ${CONFIG.matchMinutes}:00`, p.id);
    },
    tempo(p) { COMMANDS.placar(p); },

  afk(p) {
    const now = Date.now();
    if (now - (afkToggleAt[p.id] || 0) < AFK_COOLDOWN_MS) return err("Espere alguns segundos para usar !afk de novo.", p.id);
    afkToggleAt[p.id] = now;
    if (afk.has(p.id)) {
      afk.delete(p.id);
      return info(`[✅] ${p.name} voltou do AFK.`);
    }
    afk.add(p.id);
    if (p.team !== 0) room.setPlayerTeam(p.id, 0);
    info(`[💤] ${p.name} está AFK. Digite !afk de novo para voltar.`);
  },
  afks(p) {
    const names = room.getPlayerList().filter((x) => afk.has(x.id)).map((x) => x.name);
    info(names.length ? `[💤] AFK: ${names.join(", ")}` : "[💤] Ninguém AFK.", p.id);
  },


    admin(p, args) {
      if (args[0] === CONFIG.adminPassword) {
        admins.add(p.id);
        room.setPlayerAdmin(p.id, true);
        info("Agora você é admin.", p.id);
      } else err("Senha incorreta.", p.id);
    },

    impedimento(p, args) {
      if (!isAdmin(p)) return;
      CONFIG.offside = args[0] !== "off";
      alert(`Impedimento ${CONFIG.offside ? "ATIVADO" : "DESATIVADO"}.`);
    },
    stamina(p, args) {
      if (!isAdmin(p)) return err("Só admin pode ligar/desligar a stamina.", p.id);
      // !stamina on | !stamina off | !stamina (alterna)
      CONFIG.stamina = args[0] === "on" ? true : args[0] === "off" ? false : !CONFIG.stamina;
      if (!CONFIG.stamina) resetStamina();
      alert(`Stamina ${CONFIG.stamina ? "ATIVADA" : "DESATIVADA"}.`);
    },
    xg(p) {
      const sc = room.getScores();
      if (!sc) return info("Nenhuma partida em andamento.", p.id);
      info(`[📊] Gols: Red ${sc.red} x ${sc.blue} Blue | xG: Red ${fmtXg(S.xg[RED])} x ${fmtXg(S.xg[BLUE])} Blue`, p.id);
    },
    penalti(p) {
      if (!isAdmin(p)) return err("Só admin pode marcar pênalti.", p.id);
      if (!gameRunning() || p.team === 0) return err("Entre num time e comece o jogo para testar o pênalti.", p.id);
      if (S.shootout) return err("A disputa de pênaltis já está acontecendo.", p.id);
      alert(`[🚨] PÊNALTI marcado pelo admin para o ${TEAM_NAME[p.team]} ${TEAM_ICON[p.team]}. Cobrador: ${p.name}.`);
      startRestart("penalty", p.team, ATTACK_DIR[p.team] * PENALTY_X, 0, { taker: p.id });
    },
    evento(p, args) {
      if (!isAdmin(p)) return err("Só admin pode forçar eventos.", p.id);
      const names = { chuva: "rain", stamina: "superStamina" };
      if (args[0] === "fim") return endMatchEvent();
      if (args[0] === "var") {
        S.forceVar = true;
        return info("[📺] A próxima decisão (lateral, escanteio/tiro de meta ou recepção) vai sair errada e o VAR vai revisar.", p.id);
      }
      const restartEvents = { vento: "strongCurve", perfeita: "perfectFreekick" };
      if (restartEvents[args[0]]) {
        const ev = RANDOM_EVENTS.find((e) => e.name === restartEvents[args[0]]);
        const r = S.restart;
        if (r && ev.kinds.includes(r.kind)) {      // vale na cobrança que está acontecendo
          r.event = ev.name;
          if (ev.name === "perfectFreekick" && r.bar) room.setDiscProperties(28, { y: r.y - 30, yspeed: 0 });
          return alert(ev.message(r));
        }
        S.forcedRestartEvent = ev.name;
        const where = ev.name === "strongCurve" ? "no próximo escanteio ou tiro livre" : "no próximo tiro livre";
        return info(`Evento guardado: vale ${where}.`, p.id);
      }
      const ev = MATCH_EVENTS.find((e) => e.name === names[args[0]]);
      if (!ev || !gameRunning()) return err("Use: !evento chuva | stamina | vento | perfeita | var | fim (com o jogo rolando)", p.id);
      startMatchEvent(ev);
    },
    eventos(p, args) {
      if (!isAdmin(p)) return;
      CONFIG.randomEvents = args[0] !== "off";
      if (!CONFIG.randomEvents) endMatchEvent();
      alert(`Eventos aleatórios ${CONFIG.randomEvents ? "ATIVADOS" : "DESATIVADOS"}.`);
    },
    faltas(p, args) {
      if (!isAdmin(p)) return;
      CONFIG.fouls = args[0] !== "off";
      alert(`Faltas ${CONFIG.fouls ? "ATIVADAS" : "DESATIVADAS"}.`);
    },
    powershot(p, args) {
      if (!isAdmin(p)) return;
      CONFIG.powershot = args[0] !== "off";
      alert(`Powershot ${CONFIG.powershot ? "ATIVADO" : "DESATIVADO"}.`);
    },
    duracao(p, args) {
      if (!isAdmin(p)) return;
      const m = parseInt(args[0], 10);
      if (!(m > 0 && m <= 90)) return err("Use: !duracao <minutos>", p.id);
      CONFIG.matchMinutes = m;
      alert(`A partida agora tem ${m} minutos (vale a partir da próxima partida).`);
    },
    reiniciar(p) {
      if (!isAdmin(p)) return;
      room.stopGame();
      setTimeout(() => room.startGame(), 500);
    },
  };

  // Pausado esperando goleiro (início da partida ou goleiro saiu):
  // assim que os dois times têm goleiro pelo !gk, o jogo despausa sozinho.
  function autoStartIfReady() {
    if (!gameRunning() || S.ended) return;
    if (S.pausedBy !== "start" && S.pausedBy !== "gk") return;
    if (CONFIG.requireGk && missingGk().length) return;
    alert("[✅] Os dois times têm goleiro. Bola rolando!");
    room.pauseGame(false);
  }

  // Jogo pausado: cada goleiro dá !p; quando os dois derem, o jogo volta
  function gkReady(p) {
    if (S.pausedBy === "offside") return err("Aguarde: revisão do impedimento.", p.id);
    if (S.pausedBy === "replay") return err("Aguarde: recriação do golaço.", p.id);
    if (S.pausedBy === "var") return err("Aguarde: o VAR está revisando o lance.", p.id);
    if (gk[p.team] !== p.id) {
      return err("O jogo está pausado. Para voltar, os dois goleiros digitam !p.", p.id);
    }
    if (missingGk().length) return warnMissingGk();
    if (S.ready[p.team]) return info("Você já está pronto. Falta o outro goleiro.", p.id);
    S.ready[p.team] = true;
    setAvatar(p.id, "✅");
    const o = other(p.team);
    if (!S.ready[o]) {
      return info(`[✅] Goleiro do ${TEAM_NAME[p.team]} ${TEAM_ICON[p.team]} pronto (1/2). Falta o goleiro do ${TEAM_NAME[o]} dar !p.`);
    }
    info("[✅] Os dois goleiros estão prontos (2/2)!");
    room.pauseGame(false);
  }

  function moveGoalKick(p, mode) {
    const r = S.restart;
    if (!r || r.kind !== "goalkick" || r.team !== p.team) return err("Só vale em tiro de meta do seu time.", p.id);
    if (gk[p.team] !== p.id && !isAdmin(p)) return err("Só o goleiro pode escolher.", p.id);
    // !lado alterna entre os dois lados da pequena área; !centro volta ao meio
    const y = mode === "centro" ? 0 : (r.y > 0 ? -1 : 1) * (SMALL_AREA.y - 30);
    r.y = y;
    room.setDiscProperties(BALL, { x: r.x, y, xspeed: 0, yspeed: 0 });
    if (r.ticks < LOCK_TICKS) room.setDiscProperties(BLOCKER, { x: r.x, y });
    if (r.bar) showPowerBar(r.x, y);
  }

room.onPlayerChat = (p, msg) => {
  const tm = msg.match(/^t\s+(.+)$/is);
  if (tm) {                        // chat do time
    const text = tm[1].trim();
    if (text) teamChat(p.team, `${p.name}: ${text}`);
    return false;
  }
  if (!msg.startsWith("!")) return true;
  const [cmd, ...args] = msg.slice(1).trim().split(/\s+/);
  const fn = COMMANDS[cmd.toLowerCase()];
  if (fn) fn(p, args);
  else err("Comando desconhecido. Use !ajuda", p.id);
  return false; // comandos não aparecem no chat
};

// ===================== MENSAGENS AUTOMÁTICAS =====================
const AUTO_MESSAGES = [
  `[💗] Discord: ${CONFIG.discord}`,
  "[🐐] Quanto mais tempo você conduz a bola, mais forte o chute: POWERSHOT de até 3 níveis.",
  "[🐐] No x11 o impedimento vale a partir do meio-campo. Não há impedimento em lateral, escanteio e tiro de meta.",
  "[🐐] Lateral: dá para mexer a bola dentro do círculo, mas tem que chutar para dentro. Se sair do círculo ou passar da linha sem chute, o lateral é revertido.",
  "[🐐] Escanteio, tiro de meta e tiro livre: chute com o ponto no alto da barra para ter mais força. Ande de lado na hora do chute para a bola curvar (no tiro livre a curva é forte: dá para contornar a barreira).",
  `[🐐] Falta: segurar quem está com a bola (sem tocar na bola) por ${CONFIG.foulSeconds} segundos. Dentro da área é pênalti.`,
  `[🐐] Cobranças: ${CONFIG.restartSeconds}s para cobrar (pênalti: ${CONFIG.penaltySeconds}s, com o tempo no gramado), senão é revertida para o outro time.`,
  `[🐐] Stamina: segure o X por ${CONFIG.staminaChargeSeconds}s (🔋) e solte para ganhar ${CONFIG.staminaSeconds}s de arrancada (⚡). Depois, ${CONFIG.staminaCooldownSeconds}s de descanso (⏳).`,
  "[🐐] Cada time tem até 3 pausas com !p. Para voltar, os dois goleiros digitam !p.",
  "[💬] Chat do time: escreva t antes da mensagem (ex.: t toca no meio). Só o seu time vê. Apertar X 2x rápido pede a bola e avisa o time.",
  "[💤] Vai sair um pouco? Digite !afk (ninguém te coloca no time até você digitar !afk de novo).",
];
let autoIdx = 0;
setInterval(() => {
  info(AUTO_MESSAGES[autoIdx++ % AUTO_MESSAGES.length]);
}, CONFIG.autoMessageMinutes * 60 * 1000);

  // ===================== MAPA (HaxEleven RSx11) =====================
  // Um item por linha. Os índices dos discos importam: 0 = bola, 1 = círculo da bola parada,
  // 2 = bloqueio dos 2s, 26 = "pele" da bola, 28-46 = barra de força.
  function mapaDoEstadio() {
    return {
      "name": "HaxEleven RSx11 [1800, 1200]",
      "width": 2150,
      "height": 1459.86,
      "ballPhysics": "disc0",
      "vertexes": [
        { "x": 0, "y": -335, "cGroup": ["kick"] },  // 0
        { "x": 0, "y": 335, "cGroup": ["kick"] },  // 1
        { "x": 0, "y": -335, "cGroup": ["kick"] },  // 2
        { "x": 0, "y": 335, "cGroup": ["kick"] },  // 3
        { "x": -1050, "y": -675, "cMask": ["c0"], "cGroup": ["red", "blue"] },  // 4
        { "x": -1050, "y": 675, "cMask": ["c0"], "cGroup": ["red", "blue"] },  // 5
        { "x": 1050, "y": -675, "cMask": ["c1"], "cGroup": ["red", "blue"] },  // 6
        { "x": 1050, "y": 675, "cMask": ["c1"], "cGroup": ["red", "blue"] },  // 7
        { "x": 1050, "y": -300, "cMask": ["c1"], "cGroup": ["red", "blue"] },  // 8
        { "x": 1050, "y": 300, "cMask": ["c1"], "cGroup": ["red", "blue"] },  // 9
        { "x": -1050, "y": -300, "cMask": ["c0"], "cGroup": ["kick"] },  // 10
        { "x": -1050, "y": 300, "cMask": ["c0"], "cGroup": ["kick"] },  // 11
        { "x": -1800, "y": -665, "cMask": ["c0"], "cGroup": ["c0"] },  // 12
        { "x": -1800, "y": -675, "cGroup": ["c0"] },  // 13
        { "x": -1800, "y": 665, "cMask": ["c0"], "cGroup": ["c0"] },  // 14
        { "x": -1800, "y": 675, "cGroup": ["c0"] },  // 15
        { "x": 1800, "y": -665, "cMask": ["c1"], "cGroup": ["c1"] },  // 16
        { "x": 1800, "y": -675, "cGroup": ["c1"] },  // 17
        { "x": 1800, "y": 665, "cMask": ["c1"], "cGroup": ["c1"] },  // 18
        { "x": 1800, "y": 675, "cGroup": ["c1"] },  // 19
        { "x": -1535, "y": -350, "cGroup": ["kick"] },  // 20
        { "x": -1535, "y": 350, "cGroup": ["kick"] },  // 21
        { "x": 1535, "y": -350, "cGroup": ["kick"] },  // 22
        { "x": 1535, "y": 350, "cGroup": ["kick"] },  // 23
        { "x": -1535, "y": -350, "cGroup": ["kick"] },  // 24
        { "x": -1800, "y": -350, "cGroup": ["kick"] },  // 25
        { "x": -1535, "y": 350, "cGroup": ["kick"] },  // 26
        { "x": -1800, "y": 350, "cGroup": ["kick"] },  // 27
        { "x": 1535, "y": -350, "cGroup": ["kick"] },  // 28
        { "x": 1800, "y": -350, "cGroup": ["kick"] },  // 29
        { "x": 1535, "y": 350, "cGroup": ["kick"] },  // 30
        { "x": 1800, "y": 350, "cGroup": ["kick"] },  // 31
        { "x": 1750, "y": 1200, "cGroup": ["kick"] },  // 32
        { "x": 1800, "y": 1150, "cGroup": ["kick"] },  // 33
        { "x": 1750, "y": -1200, "cGroup": ["kick"] },  // 34
        { "x": 1800, "y": -1150, "cGroup": ["kick"] },  // 35
        { "x": -1750, "y": 1200, "cGroup": ["kick"] },  // 36
        { "x": -1800, "y": 1150, "cGroup": ["kick"] },  // 37
        { "x": -1750, "y": -1200, "cGroup": ["kick"] },  // 38
        { "x": -1800, "y": -1150, "cGroup": ["kick"] },  // 39
        { "x": -1800, "y": -172 },  // 40
        { "x": -1908, "y": -172 },  // 41
        { "x": -1800, "y": 172 },  // 42
        { "x": -1908, "y": 172 },  // 43
        { "x": -1908, "y": -172 },  // 44
        { "x": -1908, "y": 172 },  // 45
        { "x": 1800, "y": -172 },  // 46
        { "x": 1908, "y": -172 },  // 47
        { "x": 1800, "y": 172 },  // 48
        { "x": 1908, "y": 172 },  // 49
        { "x": 1908, "y": -172 },  // 50
        { "x": 1908, "y": 172 },  // 51
        { "x": -1908, "y": 172 },  // 52
        { "x": -2010, "y": 260 },  // 53
        { "x": -1908, "y": -172 },  // 54
        { "x": -2010, "y": -260 },  // 55
        { "x": 1908, "y": 172 },  // 56
        { "x": 2010, "y": 260 },  // 57
        { "x": 1908, "y": -172 },  // 58
        { "x": 2010, "y": -260 },  // 59
        { "x": 0, "y": -335, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"] },  // 60
        { "x": 0, "y": -1200, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"] },  // 61
        { "x": 0, "y": -1200, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"] },  // 62
        { "x": 0, "y": -1600, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"] },  // 63
        { "x": 0, "y": 335, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"] },  // 64
        { "x": 0, "y": 1200, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"] },  // 65
        { "x": 0, "y": 1200, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"] },  // 66
        { "x": 0, "y": 1600, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"] },  // 67
        { "x": 1275, "y": 2.5, "cGroup": ["kick"] },  // 68
        { "x": 1275, "y": -2.5, "cGroup": ["kick"] },  // 69
        { "x": -1275, "y": 2.5, "cGroup": ["kick"] },  // 70
        { "x": -1275, "y": -2.5, "cGroup": ["kick"] },  // 71
        { "x": -1800, "y": 675, "cMask": ["c0"] },  // 72
        { "x": -2300, "y": 675, "cMask": ["c0"], "cGroup": ["c0"] },  // 73
        { "x": -1800, "y": -675, "cMask": ["c0"] },  // 74
        { "x": -2300, "y": -675, "cMask": ["c0"], "cGroup": ["c0"] },  // 75
        { "x": 1800, "y": 675, "cMask": ["c1"] },  // 76
        { "x": 2300, "y": 675, "cMask": ["c1"], "cGroup": ["c1"] },  // 77
        { "x": 1800, "y": -675, "cMask": ["c1"], "cGroup": ["c1"] },  // 78
        { "x": 2300, "y": -675, "cMask": ["c1"], "cGroup": ["c1"] },  // 79
        { "x": 1800, "y": -1200, "cGroup": ["kick"] },  // 80
        { "x": 1800, "y": 1200, "cGroup": ["kick"] },  // 81
        { "x": -1800, "y": -1200, "cGroup": ["kick"] },  // 82
        { "x": -1800, "y": 1200, "cGroup": ["kick"] },  // 83
        { "x": 1785, "y": 174, "cGroup": ["c2"] },  // 84
        { "x": 1785, "y": -174, "cGroup": ["c2"] },  // 85
        { "x": -1785, "y": 174, "cGroup": ["c3"] },  // 86
        { "x": -1785, "y": -174, "cGroup": ["c3"] },  // 87
        { "x": 2050, "y": -1259.86, "cGroup": ["kick"] },  // 88
        { "x": 2050, "y": 1259.86, "cGroup": ["kick"] },  // 89
        { "x": -2050, "y": -1259.86, "cGroup": ["kick"] },  // 90
        { "x": -2050, "y": 1259.86, "cGroup": ["kick"] },  // 91
        { "x": 2052, "y": -1261.86, "cGroup": ["kick"] },  // 92
        { "x": 2052, "y": 1261.86, "cGroup": ["kick"] },  // 93
        { "x": -2052, "y": -1261.86, "cGroup": ["kick"] },  // 94
        { "x": -2052, "y": 1261.86, "cGroup": ["kick"] }  // 95
      ],
      "segments": [
        { "v0": 0, "v1": 1, "curve": 180, "curveF": 6.123233995736766e-17, "cMask": ["red", "blue"], "cGroup": ["redKO", "kick"], "color": "C7E6BD" },  // 0
        { "v0": 3, "v1": 2, "curve": 180, "curveF": 6.123233995736766e-17, "cMask": ["red", "blue"], "cGroup": ["blueKO", "kick"], "color": "C7E6BD" },  // 1
        { "v0": 9, "v1": 8, "curve": 107, "curveF": 0.7399610750284877, "cMask": ["c1"], "color": "C7E6BD" },  // 2
        { "v0": 10, "v1": 11, "curve": 107, "curveF": 0.7399610750284877, "cMask": ["c0"], "color": "C7E6BD" },  // 3
        { "v0": 12, "v1": 13, "vis": false, "cMask": ["c0"], "color": "C7E6BD" },  // 4
        { "v0": 14, "v1": 15, "vis": false, "cMask": ["c0"], "color": "C7E6BD" },  // 5
        { "v0": 16, "v1": 17, "vis": false, "cMask": ["c1"], "color": "C7E6BD" },  // 6
        { "v0": 18, "v1": 19, "vis": false, "cMask": ["c1"], "color": "C7E6BD" },  // 7
        { "v0": 20, "v1": 21, "cGroup": ["kick"], "color": "C7E6BD" },  // 8
        { "v0": 22, "v1": 23, "cGroup": ["kick"], "color": "C7E6BD" },  // 9
        { "v0": 24, "v1": 25, "cGroup": ["kick"], "color": "C7E6BD" },  // 10
        { "v0": 26, "v1": 27, "cGroup": ["kick"], "color": "C7E6BD" },  // 11
        { "v0": 28, "v1": 29, "cGroup": ["kick"], "color": "C7E6BD" },  // 12
        { "v0": 30, "v1": 31, "cGroup": ["kick"], "color": "C7E6BD" },  // 13
        { "v0": 32, "v1": 33, "curve": 89.99999999999999, "curveF": 1.0000000000000002, "cGroup": ["kick"], "color": "C7E6BD" },  // 14
        { "v0": 35, "v1": 34, "curve": 89.99999999999999, "curveF": 1.0000000000000002, "cGroup": ["kick"], "color": "C7E6BD" },  // 15
        { "v0": 37, "v1": 36, "curve": 89.99999999999999, "curveF": 1.0000000000000002, "cGroup": ["kick"], "color": "C7E6BD" },  // 16
        { "v0": 38, "v1": 39, "curve": 89.99999999999999, "curveF": 1.0000000000000002, "cGroup": ["kick"], "color": "C7E6BD" },  // 17
        { "v0": 52, "v1": 53, "color": "FFFFFF" },  // 18
        { "v0": 54, "v1": 55, "color": "FFFFFF" },  // 19
        { "v0": 56, "v1": 57, "color": "FFFFFF" },  // 20
        { "v0": 58, "v1": 59, "color": "FFFFFF" },  // 21
        { "v0": 60, "v1": 61, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"], "color": "C7E6BD" },  // 22
        { "v0": 62, "v1": 63, "vis": false, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"], "color": "transparent" },  // 23
        { "v0": 64, "v1": 65, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"], "color": "C1E7C0" },  // 24
        { "v0": 66, "v1": 67, "vis": false, "cMask": ["red", "blue"], "cGroup": ["redKO", "blueKO"], "color": "transparent" },  // 25
        { "v0": 68, "v1": 69, "curve": 180, "curveF": 6.123233995736766e-17, "cGroup": ["kick"], "color": "C7E6BD" },  // 26
        { "v0": 68, "v1": 69, "curve": 89.99999999999999, "curveF": 1.0000000000000002, "cGroup": ["kick"], "color": "C7E6BD" },  // 27
        { "v0": 68, "v1": 69, "cGroup": ["kick"], "color": "C7E6BD" },  // 28
        { "v0": 69, "v1": 68, "curve": 89.99999999999999, "curveF": 1.0000000000000002, "cGroup": ["kick"], "color": "C7E6BD" },  // 29
        { "v0": 69, "v1": 68, "curve": 180, "curveF": 6.123233995736766e-17, "cGroup": ["kick"], "color": "C7E6BD" },  // 30
        { "v0": 70, "v1": 71, "curve": 180, "curveF": 6.123233995736766e-17, "cGroup": ["kick"], "color": "C7E6BD" },  // 31
        { "v0": 70, "v1": 71, "curve": 89.99999999999999, "curveF": 1.0000000000000002, "cGroup": ["kick"], "color": "C7E6BD" },  // 32
        { "v0": 70, "v1": 71, "cGroup": ["kick"], "color": "C7E6BD" },  // 33
        { "v0": 71, "v1": 70, "curve": 89.99999999999999, "curveF": 1.0000000000000002, "cGroup": ["kick"], "color": "C7E6BD" },  // 34
        { "v0": 71, "v1": 70, "curve": 180, "curveF": 6.123233995736766e-17, "cGroup": ["kick"], "color": "C7E6BD" },  // 35
        { "v0": 72, "v1": 73, "vis": false, "cMask": ["c0"], "color": "transparent" },  // 36
        { "v0": 74, "v1": 75, "vis": false, "cMask": ["c0"], "color": "transparent" },  // 37
        { "v0": 76, "v1": 77, "vis": false, "cMask": ["c1"], "color": "transparent" },  // 38
        { "v0": 78, "v1": 79, "vis": false, "cMask": ["c1"], "color": "transparent" },  // 39
        { "v0": 80, "v1": 81, "cGroup": ["kick"], "color": "C7E6BD" },  // 40
        { "v0": 82, "v1": 83, "cGroup": ["kick"], "color": "C7E6BD" },  // 41
        { "v0": 80, "v1": 82, "cGroup": ["kick"], "color": "C7E6BD" },  // 42
        { "v0": 81, "v1": 83, "cGroup": ["kick"], "color": "C7E6BD" },  // 43
        { "v0": 5, "v1": 72, "cMask": ["c0"], "color": "C7E6BD" },  // 44
        { "v0": 4, "v1": 74, "cMask": ["c0"], "color": "C7E6BD" },  // 45
        { "v0": 6, "v1": 78, "cMask": ["c1"], "color": "C7E6BD" },  // 46
        { "v0": 7, "v1": 76, "cMask": ["c1"], "color": "C7E6BD" },  // 47
        { "v0": 48, "v1": 56, "bCoef": 1.1, "cMask": ["red", "blue", "ball"], "color": "FFFFFF" },  // 48
        { "v0": 46, "v1": 58, "color": "FFFFFF" },  // 49
        { "v0": 58, "v1": 56, "color": "FFFFFF" },  // 50
        { "v0": 54, "v1": 40, "color": "FFFFFF" },  // 51
        { "v0": 52, "v1": 42, "color": "FFFFFF" },  // 52
        { "v0": 54, "v1": 52, "color": "FFFFFF" },  // 53
        { "v0": 6, "v1": 8, "cMask": ["c1"], "color": "C7E6BD" },  // 54
        { "v0": 9, "v1": 7, "cMask": ["c1"], "color": "C7E6BD" },  // 55
        { "v0": 8, "v1": 9, "cGroup": ["kick"], "color": "C7E6BD" },  // 56
        { "v0": 5, "v1": 11, "cMask": ["c0"], "color": "C7E6BD" },  // 57
        { "v0": 10, "v1": 11, "cGroup": ["kick"], "color": "C7E6BD" },  // 58
        { "v0": 10, "v1": 4, "cMask": ["c0"], "color": "C7E6BD" },  // 59
        { "v0": 84, "v1": 85, "bCoef": 0, "vis": false, "cMask": ["c2"] },  // 60
        { "v0": 86, "v1": 87, "bCoef": 0, "vis": false, "cMask": ["c3"] },  // 61
        { "v0": 88, "v1": 89, "cGroup": ["kick"], "color": "43774E" },  // 62
        { "v0": 90, "v1": 91, "cGroup": ["kick"], "color": "43774E" },  // 63
        { "v0": 88, "v1": 90, "cGroup": ["kick"], "color": "43774E" },  // 64
        { "v0": 89, "v1": 91, "cGroup": ["kick"], "color": "43774E" },  // 65
        { "v0": 92, "v1": 93, "cGroup": ["kick"], "color": "43774E" },  // 66
        { "v0": 94, "v1": 95, "cGroup": ["kick"], "color": "43774E" },  // 67
        { "v0": 92, "v1": 94, "cGroup": ["kick"], "color": "43774E" },  // 68
        { "v0": 93, "v1": 95, "cGroup": ["kick"], "color": "43774E" }  // 69
      ],
      "planes": [
        { "normal": [0, 1], "dist": -1238.14, "bCoef": 0, "cMask": ["ball"] },  // 0
        { "normal": [0, -1], "dist": -1238.14, "bCoef": 0, "cMask": ["ball"] },  // 1
        { "normal": [-1, 0], "dist": -2300, "bCoef": 0, "cMask": ["ball"] },  // 2
        { "normal": [1, 0], "dist": -2300, "bCoef": 0, "cMask": ["ball"] },  // 3
        { "normal": [0, -1], "dist": -1459.86, "bCoef": 0 },  // 4
        { "normal": [0, 1], "dist": -1659.86, "bCoef": 0 },  // 5
        { "normal": [1, 0], "dist": -2150, "bCoef": 0 },  // 6
        { "normal": [-1, 0], "dist": -2150, "bCoef": 0 },  // 7
        { "normal": [0, 1], "dist": -1459.86, "bCoef": 0 }  // 8
      ],
      "goals": [
        { "p0": [-1810, -170], "p1": [-1810, 170], "team": "red" },  // 0
        { "p0": [1810, 170], "p1": [1810, -170], "team": "blue" }  // 1
      ],
      "playerPhysics": { "bCoef": 0.05, "acceleration": 0.119, "kickingAcceleration": 0.1 },
      "discs": [
        { "radius": 8, "bCoef": 0.2, "invMass": 1.65, "cGroup": ["ball", "kick", "score"] },  // 0
        { "pos": [0, 9999], "radius": 50, "bCoef": 0, "invMass": 0, "color": "transparent", "cMask": ["red"], "cGroup": ["ball", "c2", "c3"] },  // 1
        { "pos": [0, 9999], "radius": 17.5, "bCoef": 0, "invMass": 0, "color": "transparent", "cMask": ["red", "blue"], "cGroup": ["ball"] },  // 2
        { "pos": [-1800, -172], "radius": 5, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 3
        { "pos": [-1800, 172], "radius": 5, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 4
        { "pos": [1800, 172], "radius": 5, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 5
        { "pos": [1800, -172], "radius": 5, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 6
        { "pos": [-2010, 260], "radius": 5, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 7
        { "pos": [2010, 260], "radius": 5, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 8
        { "pos": [-2010, -260], "radius": 5, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 9
        { "pos": [2010, -260], "radius": 5, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 10
        { "pos": [-1800, 1200], "radius": 3, "bCoef": 1, "invMass": 0, "damping": 0, "color": "F89123", "cMask": ["ball"], "cGroup": ["wall"] },  // 11
        { "pos": [-1800, -1200], "radius": 3, "bCoef": 1, "invMass": 0, "damping": 0, "color": "F89123", "cMask": ["ball"], "cGroup": ["wall"] },  // 12
        { "pos": [1800, 1200], "radius": 3, "bCoef": 1, "invMass": 0, "damping": 0, "color": "F89123", "cMask": ["ball"], "cGroup": ["wall"] },  // 13
        { "pos": [1800, -1200], "radius": 3, "bCoef": 1, "invMass": 0, "damping": 0, "color": "F89123", "cMask": ["ball"], "cGroup": ["wall"] },  // 14
        { "pos": [-1908, -172], "radius": 3, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 15
        { "pos": [-1908, 172], "radius": 3, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 16
        { "pos": [1908, 172], "radius": 3, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 17
        { "pos": [1908, -172], "radius": 3, "bCoef": 1.1, "invMass": 0, "damping": 0, "cMask": ["red", "blue", "ball"], "cGroup": ["wall"] },  // 18
        { "pos": [9999, 9999], "radius": 0, "invMass": 0, "color": "54EC", "cMask": [], "cGroup": [] },  // 19
        { "pos": [9999, -9999], "radius": 0, "invMass": 0, "color": "54EC", "cMask": [], "cGroup": [] },  // 20
        { "pos": [-9999, 9999], "radius": 0, "invMass": 0, "color": "54EC", "cMask": [], "cGroup": [] },  // 21
        { "pos": [-9999, -9999], "radius": 0, "invMass": 0, "color": "54EC", "cMask": [], "cGroup": [] },  // 22
        { "pos": [0, 5.14], "radius": 0, "invMass": 1e+250, "color": "transparent", "cMask": [], "cGroup": [] },  // 23
        { "pos": [-4.5, -2.6], "radius": 0, "invMass": 1e+250, "color": "transparent", "cMask": [], "cGroup": [] },  // 24
        { "pos": [4.5, -2.6], "radius": 0, "invMass": 1e+250, "color": "transparent", "cMask": [], "cGroup": [] },  // 25
        { "radius": 0, "invMass": 1e+250, "cMask": [], "cGroup": [] },  // 26
        { "radius": 0, "invMass": 1e+250, "cMask": [], "cGroup": [] },  // 27
        { "pos": [9990, -16], "radius": 2, "bCoef": 1, "damping": 1, "color": "0", "cMask": ["ball", "c1"], "cGroup": ["c0"] },  // 28
        { "pos": [9990, -32], "radius": 0, "bCoef": 1, "invMass": 0, "damping": 1, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c1"] },  // 29
        { "pos": [9990, 32], "radius": 0, "bCoef": 1, "invMass": 0, "damping": 1, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c1"] },  // 30
        { "pos": [9990, -30], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 31
        { "pos": [9990, -26], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 32
        { "pos": [9990, -22], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 33
        { "pos": [9990, -18], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 34
        { "pos": [9990, -14], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 35
        { "pos": [9990, -10], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 36
        { "pos": [9990, -6], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 37
        { "pos": [9990, -2], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 38
        { "pos": [9990, 2], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 39
        { "pos": [9990, 6], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 40
        { "pos": [9990, 10], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 41
        { "pos": [9990, 14], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 42
        { "pos": [9990, 18], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 43
        { "pos": [9990, 22], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 44
        { "pos": [9990, 26], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] },  // 45
        { "pos": [9990, 30], "radius": 0, "bCoef": 0, "invMass": 0, "damping": 0, "color": "0", "cMask": ["ball", "c0"], "cGroup": ["c2"] }  // 46
      ],
      "maxViewWidth": 3550,
      "spawnDistance": 400,
      "joints": [
        { "d0": 19, "d1": 20, "length": 19998, "color": "ED6A5A" },  // 0
        { "d0": 21, "d1": 22, "length": 19998, "color": "5995ED" },  // 1
        { "d0": 0, "d1": 26, "length": 0, "color": "transparent" },  // 2
        { "d0": 0, "d1": 27, "length": 0, "color": "transparent" },  // 3
        { "d0": 0, "d1": 23, "length": 5.14, "color": "transparent" },  // 4
        { "d0": 0, "d1": 24, "length": 5.14, "color": "transparent" },  // 5
        { "d0": 0, "d1": 25, "length": 5.14, "color": "transparent" },  // 6
        { "d0": 23, "d1": 24, "length": 8.902, "color": "transparent" },  // 7
        { "d0": 23, "d1": 25, "length": 8.902, "color": "transparent" },  // 8
        { "d0": 24, "d1": 25, "length": 8.902, "color": "transparent" },  // 9
        { "d0": 29, "d1": 30, "length": 0, "color": "FF0000", "strength": 0 },  // 10
        { "d0": 29, "d1": 31, "length": 0, "color": "FF1200", "strength": 0 },  // 11
        { "d0": 31, "d1": 32, "length": 0, "color": "FF2400", "strength": 0 },  // 12
        { "d0": 32, "d1": 33, "length": 0, "color": "FF4900", "strength": 0 },  // 13
        { "d0": 33, "d1": 34, "length": 0, "color": "FF6D00", "strength": 0 },  // 14
        { "d0": 34, "d1": 35, "length": 0, "color": "FF9200", "strength": 0 },  // 15
        { "d0": 35, "d1": 36, "length": 0, "color": "FFB600", "strength": 0 },  // 16
        { "d0": 36, "d1": 37, "length": 0, "color": "FFDB00", "strength": 0 },  // 17
        { "d0": 37, "d1": 38, "length": 0, "color": "FFFF00", "strength": 0 },  // 18
        { "d0": 38, "d1": 39, "length": 0, "color": "DBFF00", "strength": 0 },  // 19
        { "d0": 39, "d1": 40, "length": 0, "color": "B6FF00", "strength": 0 },  // 20
        { "d0": 40, "d1": 41, "length": 0, "color": "92FF00", "strength": 0 },  // 21
        { "d0": 41, "d1": 42, "length": 0, "color": "6DFF00", "strength": 0 },  // 22
        { "d0": 42, "d1": 43, "length": 0, "color": "49FF00", "strength": 0 },  // 23
        { "d0": 43, "d1": 44, "length": 0, "color": "24FF00", "strength": 0 },  // 24
        { "d0": 44, "d1": 45, "length": 0, "color": "12FF00", "strength": 0 },  // 25
        { "d0": 45, "d1": 46, "length": 0, "color": "FF00", "strength": 0 },  // 26
        { "d0": 46, "d1": 30, "length": 0, "color": "FF00", "strength": 0 }  // 27
      ],
      "redSpawnPoints": [[-930, 0], [-920, 50], [-920, -50], [-915, 100], [-915, -100], [-910, 150], [-910, -150], [-900, 200], [-900, -200], [-880, 250], [-880, -250], [-150, 1300]],
      "blueSpawnPoints": [[930, 0], [920, 50], [920, -50], [915, 100], [915, -100], [910, 150], [910, -150], [900, 200], [900, -200], [880, 250], [880, -250], [150, 1300]],
      "bg": { "type": "grass", "width": 2050, "height": 1259.86, "kickOffRadius": 2, "cornerRadius": 4, "color": "43774E" }
    };
  }
})