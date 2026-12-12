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
const SCRIPT_VERSION = "2026-12-10a";   // aparece no !versao (para saber qual script a sala está rodando)
HaxballJS({webrtc: nodeDatachannel}).then((HBInit) => {


const CONFIG = {
    roomName: process.env.ROOM_NAME || "",
    password: process.env.ROOM_PASSWORD || null,
    maxPlayers: Number(process.env.MAX_PLAYERS),
    public: process.env.PUBLIC === "true",
    token: process.env.ROOM_TOKEN || "",
    geo: {
        code: process.env.GEO_CODE,
        lat: Number(process.env.GEO_LAT),
        lon: Number(process.env.GEO_LON)
    },
    noPlayer: process.env.NO_PLAYER === "true",

    adminPassword: process.env.ADMIN_PASSWORD || "",
    firstPlayerIsAdmin: process.env.FIRST_PLAYER_IS_ADMIN === "true",

    playersPerTeam: Number(process.env.PLAYERS_PER_TEAM),
    halves: Number(process.env.HALVES),   // novo
    matchMinutes: Number(process.env.MATCH_MINUTES),
    maxAddedSeconds: Number(process.env.MAX_ADDED_SECONDS),
    pausesPerTeam: Number(process.env.PAUSES_PER_TEAM),
    requireGk: process.env.REQUIRE_GK === "true",

    offside: process.env.OFFSIDE === "true",
    offsidePauseSeconds: Number(process.env.OFFSIDE_PAUSE_SECONDS),
    restartSeconds: Number(process.env.RESTART_SECONDS),
    restartWarnSeconds: Number(process.env.RESTART_WARN_SECONDS),
    penaltySeconds: Number(process.env.PENALTY_SECONDS),
    tackles: process.env.TACKLES === "true",   // novo
    tackleRange: Number(process.env.TACKLE_RANGE),   // novo
    tackleSpeed: Number(process.env.TACKLE_SPEED),   // novo
    tackleSeconds: Number(process.env.TACKLE_SECONDS),   // novo
    tackleRecoverySeconds: Number(process.env.TACKLE_RECOVERY_SECONDS),   // novo
    tackleRecoveryDrag: Number(process.env.TACKLE_RECOVERY_DRAG),   // novo
    tackleCooldownSeconds: Number(process.env.TACKLE_COOLDOWN_SECONDS),   // novo
    tackleWarnings: Number(process.env.TACKLE_WARNINGS),   // novo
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
    snowChance: Number(process.env.SNOW_CHANCE),   // novo
    snowDuration: Number(process.env.SNOW_DURATION),   // novo
    snowBallDamping: Number(process.env.SNOW_BALL_DAMPING),   // novo
    snowSlide: Number(process.env.SNOW_SLIDE),   // novo
    dogChance: Number(process.env.DOG_CHANCE),   // novo
    ufoChance: Number(process.env.UFO_CHANCE),   // novo
    ufoDuration: Number(process.env.UFO_DURATION),   // novo
    ufoAbductChance: Number(process.env.UFO_ABDUCT_CHANCE),   // novo
    ufoAbductSeconds: Number(process.env.UFO_ABDUCT_SECONDS),   // novo
    starChance: Number(process.env.STAR_CHANCE),   // novo
    starSeconds: Number(process.env.STAR_SECONDS),   // novo
    starPowerSeconds: Number(process.env.STAR_POWER_SECONDS),   // novo
    starSpeedBoost: Number(process.env.STAR_SPEED_BOOST),   // novo
    hotPotatoChance: Number(process.env.HOT_POTATO_CHANCE),   // novo
    bombSeconds: Number(process.env.BOMB_SECONDS),   // novo
    bombFreezeSeconds: Number(process.env.BOMB_FREEZE_SECONDS),   // novo
    rewindChance: Number(process.env.REWIND_CHANCE),   // novo
    strictRefChance: Number(process.env.STRICT_REF_CHANCE),   // novo
    strictRefDuration: Number(process.env.STRICT_REF_DURATION),   // novo
    strictRefFoulSeconds: Number(process.env.STRICT_REF_FOUL_SECONDS),   // novo
    letPlayChance: Number(process.env.LET_PLAY_CHANCE),   // novo
    letPlayDuration: Number(process.env.LET_PLAY_DURATION),   // novo
    noPowerChance: Number(process.env.NO_POWER_CHANCE),   // novo
    noPowerDuration: Number(process.env.NO_POWER_DURATION),   // novo
    crowdPushChance: Number(process.env.CROWD_PUSH_CHANCE),   // novo
    crowdPushDuration: Number(process.env.CROWD_PUSH_DURATION),   // novo
    crowdPushBoost: Number(process.env.CROWD_PUSH_BOOST),   // novo
    crowdPressureChance: Number(process.env.CROWD_PRESSURE_CHANCE),   // novo
    crowdPressureSeconds: Number(process.env.CROWD_PRESSURE_SECONDS),   // novo
    virusChance: Number(process.env.VIRUS_CHANCE),   // novo
    virusSeconds: Number(process.env.VIRUS_SECONDS),   // novo
    virusDrag: Number(process.env.VIRUS_DRAG),   // novo
    virusRange: Number(process.env.VIRUS_RANGE),   // novo
    quakeChance: Number(process.env.QUAKE_CHANCE),   // novo
    quakeSeconds: Number(process.env.QUAKE_SECONDS),   // novo
    quakeBallShake: Number(process.env.QUAKE_BALL_SHAKE),   // novo
    quakePlayerShake: Number(process.env.QUAKE_PLAYER_SHAKE),   // novo
    chaosChance: Number(process.env.CHAOS_CHANCE),   // novo
    legendaryChance: Number(process.env.LEGENDARY_CHANCE),   // novo
    worldShrinkSeconds: Number(process.env.WORLD_SHRINK_SECONDS),   // novo
    worldHoldSeconds: Number(process.env.WORLD_HOLD_SECONDS),   // novo
    worldReturnSeconds: Number(process.env.WORLD_RETURN_SECONDS),   // novo
    mutationSeconds: Number(process.env.MUTATION_SECONDS),   // novo
    bossHp: Number(process.env.BOSS_HP),   // novo
    bossSeconds: Number(process.env.BOSS_SECONDS),   // novo
    bossSpeed: Number(process.env.BOSS_SPEED),   // novo
    bossBalls: Number(process.env.BOSS_BALLS),   // novo
    bossPowerDamage: Number(process.env.BOSS_POWER_DAMAGE),   // novo
    bossRageSpeed: Number(process.env.BOSS_RAGE_SPEED),   // novo
    bossSwordSpinDegrees: Number(process.env.BOSS_SWORD_SPIN_DEGREES),   // novo
    bossSwordGraceSeconds: Number(process.env.BOSS_SWORD_GRACE_SECONDS),   // novo
    bossGoldSeconds: Number(process.env.BOSS_GOLD_SECONDS),   // novo
    bossKillsGk: process.env.BOSS_KILLS_GK === "true",   // novo
    halftimeVote: process.env.HALFTIME_VOTE === "true",   // novo
    halftimeVoteChance: Number(process.env.HALFTIME_VOTE_CHANCE),   // novo
    voteSeconds: Number(process.env.VOTE_SECONDS),   // novo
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
    throwChargeSeconds: Number(process.env.THROW_CHARGE_SECONDS),   // novo
    throwDecaySeconds: Number(process.env.THROW_DECAY_SECONDS),   // novo
    throwLineDistance: Number(process.env.THROW_LINE_DISTANCE),   // novo
    freekickCurve: Number(process.env.FREEKICK_CURVE),
    powerCurve: Number(process.env.POWER_CURVE),   // novo
    cornerCurve: Number(process.env.CORNER_CURVE),
    powershot: process.env.POWERSHOT === "true",
    autoSwap: process.env.AUTO_SWAP === "true",   // novo
    normalKickStrength: Number(process.env.NORMAL_KICK_STRENGTH),   // novo
    powershotMax: Number(process.env.POWERSHOT_MAX),
    powershotLevelSeconds: Number(process.env.POWERSHOT_LEVEL_SECONDS),
    kmhFactor: Number(process.env.KMH_FACTOR),

    discord: process.env.DISCORD_LINK || "",
    replayWebhook: process.env.REPLAY_WEBHOOK || "",   // novo
    replayPiecesWebhook: process.env.REPLAY_PIECES_WEBHOOK || "",   // novo
    replayCutSeconds: Number(process.env.REPLAY_CUT_SECONDS),   // novo
    joinWebhook: process.env.JOIN_WEBHOOK || "",   // novo
    chatWebhook: process.env.CHAT_WEBHOOK || "",   // novo
    chatLogSeconds: Number(process.env.CHAT_LOG_SECONDS),   // novo
    timeZone: process.env.TIME_ZONE || "",   // novo
    gifSeconds: Number(process.env.GIF_SECONDS),   // novo
    gifCooldownSeconds: Number(process.env.GIF_COOLDOWN_SECONDS),   // novo
    gifMaxPerMatch: Number(process.env.GIF_MAX_PER_MATCH),   // novo
    autoMessageMinutes: Number(process.env.AUTO_MESSAGE_MINUTES),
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
// Chute normal mais fraco: diminui a força do chute de todo mundo (kickStrength, padrão do Haxball = 5).
// Para o power e as cobranças continuarem com a mesma força, a bola fica mais "leve" na mesma proporção
// nessas horas (ver kickMass).
const KICK_SCALE = configNumber("normalKickStrength", 0.8);
STADIUM.playerPhysics.kickStrength = (STADIUM.playerPhysics.kickStrength || 5) * KICK_SCALE;
const kickMass = (m) => m / KICK_SCALE;   // peso da bola que dá a mesma força de antes da mudança
// Na barra de força o peso da bola muda a cada frame; arredondar (degraus de ~2% de força)
// corta pela metade os comandos mandados para os jogadores, sem diferença perceptível no chute.
const barMass = (m) => Math.round(m / 0.08) * 0.08;
const KICK_DAMPING_MARK = 0.95995;

// Gotas de chuva: cada gota é uma linha curta (joint) entre dois discos invisíveis que caem juntos.
// Não colidem com nada. Ficam escondidas fora do campo até começar a chover.
const RAIN_DROPS = 69;                   // (eram 70; 1 gota virou espaço para as bolas extras do boss fight)
const RAIN_BLUE = 45;                    // gotas azuis (chuva); as outras 24 são brancas (flocos de neve)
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

// Chefão do boss fight: raio (era 90; agora 3x maior)
const BOSS_R = 270;
// O disco do chefão vem ANTES dos flocos: o Haxball desenha os discos em ordem, então a espada e os
// olhos (que usam discos dos flocos) aparecem por cima dele.
const BOSS_DISC = (function addBossDisc() {
  const i = STADIUM.discs.length;
  STADIUM.discs.push({ pos: [9999, 9999], radius: BOSS_R, invMass: 0, damping: 1, bCoef: 1, color: "8EE09A", cMask: ["red", "blue", "ball"], cGroup: ["wall"] });
  return i;
})();

// Disco do OVNI: também vem antes dos flocos, para as luzes dele (discos emprestados das gotas) aparecerem por cima.
const UFO_DISC = (function addUfoDisc() {
  const i = STADIUM.discs.length;
  STADIUM.discs.push({ pos: [9999, 9999], radius: 45, invMass: 0, damping: 1, color: "B9E3C6", cMask: [], cGroup: [] });
  return i;
})();

// Cabeça do Kakalvo: também antes dos flocos, para o olho (um par de gotas emprestado) aparecer por cima dela.
// Não colide com nada: a cabeçada na bola é feita pelo script (uma vez só).
const DOG_DISC = (function addDogDisc() {
  const i = STADIUM.discs.length;
  STADIUM.discs.push({ pos: [9999, 9999], radius: 13, invMass: 0, damping: 1, color: "8B5A2B", cMask: [], cGroup: [] });
  return i;
})();

// REGRA DOS DISCOS DA CHUVA: chuva e neve só acontecem SOZINHAS (nenhum outro evento da partida ativo junto).
//   - os eventos sorteados já esperam o anterior acabar;
//   - o !evento do admin encerra os outros antes de começar;
//   - o caos absoluto não sorteia chuva nem neve.
// Por isso qualquer outro evento pode pegar emprestados os 138 discos das gotas (RAIN.first ... +137), como a espada,
// os olhos e a barra de vida do boss. Cuidados ao emprestar:
//   - chame clearRainDrops() no começo (as últimas gotas de uma chuva que acabou ainda podem estar caindo);
//   - no fim, devolva com raio 0, cor -1 e posição 9999;
//   - cada par (2i, 2i+1) já tem uma linha ligando os dois discos: azul nos primeiros RAIN_BLUE pares, branca no resto;
//   - linhas novas ligando discos de pares DIFERENTES aparecem durante a chuva/neve: tire esses pares do clima
//     (como FX.barDrops faz na neve).
const RAIN = (function addRainDrops() {
  const first = STADIUM.discs.length;
  for (let i = 0; i < RAIN_DROPS * 2; i++) {
    STADIUM.discs.push({ pos: [9999, 9999], radius: 0, invMass: 0, damping: 1, color: "transparent", cMask: [], cGroup: [] });
  }
  // As linhas não mudam de cor durante o jogo: as primeiras RAIN_BLUE são azuis (chuva) e o resto é branco (neve)
  for (let i = 0; i < RAIN_DROPS; i++) {
    STADIUM.joints.push({ d0: first + 2 * i, d1: first + 2 * i + 1, color: i < RAIN_BLUE ? "B4D2F0" : "FFFFFF", length: 0, strength: 0 });
  }
  return { first };
})();

// Espada do chefão, desenhada com linhas (o Haxball desenha cada linha com 3 de largura; linhas a 3 de distância
// formam uma peça cheia): lâmina prateada com ponta, guarda dourada, cabo marrom e pomo dourado.
// Coordenadas: u = distância do centro do chefão, ao longo da espada; v = para o lado.
// Cada peça é um PAR de discos emprestados dos flocos de neve (o par já tem uma linha branca ligando os dois, que fica
// escondida embaixo da linha colorida, desenhada depois). As linhas que ligam pares diferentes (o fim de cada fio da
// lâmina até a ponta) aparecem se esses flocos caírem na neve, então a neve não usa os flocos da espada (FX.swordDrops).
const BOSS_SWORD = (function buildSword() {
  const R = BOSS_R, U0 = R + 92, TIP = R + 392;      // começo da lâmina e ponta (300 de lâmina)
  const pairs = [], extra = [];
  // Lâmina: 5 fios lado a lado (15 de largura). O do meio vai até a ponta; os outros dobram antes e fecham nela.
  pairs.push({ a: { u: U0, v: 0 }, b: { u: TIP, v: 0 }, color: "8C96A1" });          // par 0: o "b" é a ponta
  for (const [v, color] of [[-3, "C2C9D1"], [3, "C2C9D1"], [-6, "E6EAEE"], [6, "E6EAEE"]]) {
    const bend = TIP - 10 * Math.abs(v);
    pairs.push({ a: { u: U0, v }, b: { u: bend, v }, color });
    extra.push({ from: pairs.length - 1, color });                                   // dobra até a ponta
  }
  // Guarda: 4 linhas atravessadas (12 de grossura, 84 de largura)
  for (const [u, w] of [[R + 80.5, 38], [R + 83.5, 42], [R + 86.5, 42], [R + 89.5, 38]]) {
    pairs.push({ a: { u, v: -w }, b: { u, v: w }, color: "D4A017" });
  }
  // Cabo: 3 linhas (o meio mais escuro, parece a fita enrolada)
  for (const [v, color] of [[-3, "7A4A2A"], [0, "5C3820"], [3, "7A4A2A"]]) {
    pairs.push({ a: { u: R + 16, v }, b: { u: R + 80, v }, color });
  }
  // Pomo: um disco dourado (o outro disco do par fica no mesmo lugar: linha de tamanho zero)
  pairs.push({ a: { u: R + 8, v: 0, r: 11, color: 0xD4A017 }, b: { u: R + 8, v: 0 }, color: null });
  const pts = pairs.flatMap((p) => [p.a, p.b]);
  return { pairs, extra, pts, tip: 1, reach: TIP, halfWidth: 8 };   // tip = índice da ponta em pts
})();
// Olhos do chefão 𓁹 𓁹: cada olho é um floco (2 discos): o branco do olho e a pupila preta, que olha para a bola.
// dx/dy = posição do olho em relação ao centro do chefão
const BOSS_EYES = [{ dx: -110, dy: -60 }, { dx: 110, dy: -60 }];
const BOSS_EYE_R = 70, BOSS_PUPIL_R = 30, BOSS_PUPIL_MOVE = 34;   // raio do olho, da pupila e quanto a pupila anda
// Rosto do chefão: sobrancelhas e boca feitas de bolinhas pretas encostadas (preto com contorno preto vira um traço
// liso) e o nariz. Não dá para usar linhas: o Haxball desenha as linhas antes dos discos, e o chefão cobriria.
// Discos emprestados das gotas azuis da chuva (só durante o boss; a chuva e a neve não perdem nada).
// Expressões (x, y em relação ao centro do chefão):
//   brow: sobrancelha esquerda de (inX, inY) até (outX, outY) (a direita é o espelho);
//   mouth: boca de -w a +w; y = base + curve * (1 - (x/w)²)  (curve > 0 sorri, < 0 fica triste/bravo);
//   pupil: raio da pupila.
const BOSS_FACE = {
  browDiscs: 7, browR: 14, mouthDiscs: 15, mouthR: 10, mouthW: 110, nose: { x: 0, y: 25, r: 30, color: 0xF29B9B },
  moods: {
    calm:    { brow: { inX: -45, inY: -168, outX: -170, outY: -172 }, mouth: { base: 118, curve: 30 },  pupil: 30 },
    annoyed: { brow: { inX: -45, inY: -146, outX: -170, outY: -182 }, mouth: { base: 135, curve: 0 },   pupil: 26 },
    furious: { brow: { inX: -45, inY: -128, outX: -170, outY: -196 }, mouth: { base: 165, curve: -45 }, pupil: 20 },
    evil:    { brow: { inX: -45, inY: -128, outX: -170, outY: -196 }, mouth: { base: 105, curve: 60 },  pupil: 22 },
  },
};
const BOSS_FACE_PAIRS = 15;   // pares de gotas reservados para o rosto (as gotas seguintes ficam para o OVNI)
// Barra de vida embaixo do chefão, feita de linhas (igual à barra de força): fundo cinza e a parte cheia, que encolhe
// e muda de cor: verde (mais de 75%), amarela (até 50%), laranja (até 25%) e vermelha.
// rows = quantas linhas empilhadas (a espessura); cada linha usa 6 discos emprestados dos flocos.
const BOSS_BAR = { rows: 1, width: 420, rowGap: 3, dy: BOSS_R + 35, back: "4A4A4A",
  colors: ["FF3B30", "FF9500", "FFD60A", "34C759"] };   // vermelha, laranja, amarela, verde

// Luzes do OVNI: um anel de lâmpadas na borda do disco e a cúpula no meio, que piscam trocando de cor (as cores
// "andam" em volta do anel). Discos emprestados das gotas azuis que o boss não usa (o OVNI nunca acontece junto
// com chuva, neve ou boss). Cada par de gotas fica com duas lâmpadas vizinhas: a linha azul do par passa por
// dentro do OVNI e fica escondida embaixo dele.
const UFO_LIGHTS = { count: 8, ring: 33, r: 8, dome: 17, domeColor: 0xE8FFF4, blinkTicks: 10,
  colors: [0xFF5C5C, 0xFFB340, 0xFFF06A, 0x6CFF8C, 0x5CD6FF, 0x6C8CFF, 0xD77CFF, 0xFF7AD1] };

// Kakalvo desenhado com linhas, visto de lado (olhando para a direita; vira quando corre para a esquerda).
// O disco do cachorro é a cabeça (a bola bate nela); corpo, pernas, rabo, orelha e focinho são linhas entre gotas
// emprestadas (raio 0). Cada par de pontos é uma linha. Coordenadas em relação ao centro da cabeça (y para baixo).
const DOG_DRAW = {
  lines: [
    { a: [-4, 10], b: [-44, 10], color: "8B5A2B" },    // corpo (3 linhas lado a lado)
    { a: [-4, 13], b: [-44, 13], color: "8B5A2B" },
    { a: [-4, 16], b: [-44, 16], color: "7A4A22" },
    { a: [-10, 16], b: [-4, 32], color: "7A4A22" },     // perna da frente (esticada, correndo)
    { a: [-40, 16], b: [-47, 32], color: "7A4A22" },    // perna de trás
    { a: [-44, 10], b: [-58, -4], color: "8B5A2B" },    // rabo
    { a: [-3, -9], b: [-10, -21], color: "5C3A1A" },   // orelha
    { a: [8, 3], b: [22, 6], color: "8B5A2B" },        // focinho
  ],
  eye: { x: 5, y: -4, r: 4.5, pupil: 2.5, look: 1.5 },   // olho (discos, por cima da cabeça): branco e pupila
  speed: 5.5, syncTicks: 15, chaseSeconds: 7, flipTicks: 10, reach: 36, headbutt: 7,   // reach: distância da cabeçada; headbutt: força   // velocidade, de quanto em quanto tempo dá um passo (e corrige o rumo), tempo máximo correndo atrás da bola
};

// Discos dos eventos: cachorro Kakalvo (a bola bate nele), OVNI da abdução e estrela. Escondidos fora do campo.
const FX = (function addEventDiscs() {
  const first = STADIUM.discs.length;
  STADIUM.discs.push({ pos: [9999, 9999], radius: 12, invMass: 0, damping: 1, color: "FFD23F", cMask: [], cGroup: [] });
  // Fim do mundo: 4 paredes enormes e escuras (esquerda, direita, cima, baixo). Empurram jogadores e bola.
  for (let i = 0; i < 4; i++) {
    STADIUM.discs.push({ pos: [9999, 9999], radius: 4000, invMass: 0, damping: 1, bCoef: 0.3, color: "0D0D0D", cMask: ["red", "blue", "ball"], cGroup: ["wall"] });
  }
  // Boss fight: o chefão (disco criado antes dos flocos, em BOSS_DISC).
  // Espada e olhos: discos emprestados dos flocos de neve (os primeiros flocos brancos)
  const boss = BOSS_DISC, sword = BOSS_SWORD.pts.map((_, i) => RAIN.first + 2 * RAIN_BLUE + i);
  BOSS_SWORD.pairs.forEach((p, i) => {
    if (p.color) STADIUM.joints.push({ d0: sword[2 * i], d1: sword[2 * i + 1], color: p.color, length: 0, strength: 0 });
  });
  for (const e of BOSS_SWORD.extra) {
    STADIUM.joints.push({ d0: sword[2 * e.from + 1], d1: sword[BOSS_SWORD.tip], color: e.color, length: 0, strength: 0 });
  }
  const swordDrops = new Set(sword.map((d) => (d - RAIN.first) >> 1));
  // Rosto: os primeiros discos das gotas azuis (sem linhas novas: a linha azul de cada par fica embaixo do chefão)
  const F = BOSS_FACE, faceCount = 2 * F.browDiscs + F.mouthDiscs + 1;
  const face = Array.from({ length: faceCount }, (_, i) => RAIN.first + i);
  if (faceCount > 2 * BOSS_FACE_PAIRS) throw new Error("rosto do boss maior que BOSS_FACE_PAIRS");
  const eyeBase = RAIN.first + 2 * RAIN_BLUE + sword.length;   // começa num floco inteiro (a espada usa pares)
  const eyes = BOSS_EYES.map((_, i) => ({ white: eyeBase + 2 * i, pupil: eyeBase + 2 * i + 1 }));
  // Barra de vida: por linha, L (começo), B (fim do fundo) e uma ponta por cor. As cores que não estão em uso ficam
  // em cima do L (linha de tamanho zero, invisível). As linhas brancas que já ligam os pares de flocos ficam
  // escondidas embaixo das coloridas (o Haxball desenha as linhas na ordem em que foram criadas).
  // A neve não usa esses flocos (senão as linhas coloridas apareceriam ligando flocos pelo campo).
  const barBase = eyeBase + 2 * BOSS_EYES.length, per = 2 + BOSS_BAR.colors.length;
  const rows = Math.min(BOSS_BAR.rows, Math.floor((RAIN.first + 2 * RAIN_DROPS - barBase) / per));
  const bar = Array.from({ length: rows }, (_, r) => {
    const b = barBase + per * r;
    const row = { L: b, B: b + 1, tips: BOSS_BAR.colors.map((_, t) => b + 2 + t) };
    STADIUM.joints.push({ d0: row.L, d1: row.B, color: BOSS_BAR.back, length: 0, strength: 0 });
    row.tips.forEach((d, t) => STADIUM.joints.push({ d0: row.L, d1: d, color: BOSS_BAR.colors[t], length: 0, strength: 0 }));
    return row;
  });
  const barDrops = new Set();
  for (const row of bar) for (const d of [row.L, row.B, ...row.tips]) barDrops.add((d - RAIN.first) >> 1);
  // Bolas extras: iguais à bola (brancas e carregam power), mas sem fazer gol (não têm "score").
  // Escondidas, não colidem com nada (senão as paredes do mapa puxariam elas de volta para a borda).
  const balls = [];
  for (let i = 0; i < 5; i++) {
    balls.push(STADIUM.discs.length);
    STADIUM.discs.push({ pos: [9999, 9999], radius: 8, invMass: 1.65, damping: 0.99, bCoef: 0.2, color: "FFFFFF", cMask: [], cGroup: [] });
  }
  // OVNI: lâmpadas e cúpula (o 2º disco do par da cúpula fica no mesmo lugar, escondido)
  const ufoBase = RAIN.first + 2 * BOSS_FACE_PAIRS;
  const ufoLights = Array.from({ length: UFO_LIGHTS.count }, (_, i) => ufoBase + i);
  const ufoDome = [ufoBase + UFO_LIGHTS.count, ufoBase + UFO_LIGHTS.count + 1];
  // Kakalvo: primeiro os flocos brancos que sobraram depois da barra, depois as gotas azuis depois do OVNI.
  // Esses pares ganham linhas marrons, então a chuva e a neve não usam (FX.dogDrops).
  const dogPool = [];
  for (let d = barBase + per * rows; d < RAIN.first + 2 * RAIN_DROPS; d++) dogPool.push(d);
  for (let d = ufoBase + UFO_LIGHTS.count + 2; dogPool.length < 2 * DOG_DRAW.lines.length; d++) dogPool.push(d);
  const dogPts = dogPool.slice(0, 2 * DOG_DRAW.lines.length);
  DOG_DRAW.lines.forEach((l, i) => STADIUM.joints.push({ d0: dogPts[2 * i], d1: dogPts[2 * i + 1], color: l.color, length: 0, strength: 0 }));
  const dogDrops = new Set(dogPts.map((d) => (d - RAIN.first) >> 1));
  // Olho: o par de gotas seguinte (branco do olho e pupila). Sem linha nova, então a chuva continua usando.
  const dogEye = [dogPool[dogPool.length - 1] + 1, dogPool[dogPool.length - 1] + 2];
  return { dog: DOG_DISC, dogPts, dogDrops, dogEye, ufo: UFO_DISC, ufoLights, ufoDome, star: first, walls: [first + 1, first + 2, first + 3, first + 4],
    boss, sword, swordDrops, face, eyes, bar, barDrops, balls };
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
// Lateral: em vez do círculo, uma LINHA RETA paralela à lateral, de uma linha de fundo à outra. Quem não é do time
// que cobra não passa dela (fica do lado de dentro do campo). É o mesmo disco da barreira, só que gigante: a borda
// dele fica reta no campo (curva de menos de 10 px nas pontas).
const THROW_LINE_R = 200000;

  const BALL = 0;                          // disco da bola
  const BARRIER = 1;                       // círculo da bola parada
  const BLOCKER = 2;                       // disco sólido em cima da bola nos primeiros 2s
  const BALL_SKIN = 26;                    // disco preso à bola (mesma cor da bola)

const BALL_INVMASS = 1.65;               // bola normal
// Lê um número do CONFIG. Aceita "3,4" (vírgula) e, se estiver faltando ou inválido, usa o padrão
// e avisa no console (antes, um valor faltando deixava o powershot sem força nenhuma).
function configNumber(name, fallback) {
  const v = CONFIG[name];
  const n = typeof v === "number" ? v : parseFloat(String(v).replace(",", "."));
  if (Number.isFinite(n) && n > 0) return n;
  console.warn(`[x11] CONFIG.${name} está faltando ou inválido (${v}). Usando ${fallback}.`);
  return fallback;
}
const BALL_MAX_INVMASS = configNumber("powershotMax", 3.4);   // powershot 100% (original 4.0)
const THROW_MIN = 0.9, THROW_MAX = 2.7;  // lateral: 0% = metade da força original, 100% = 1,5x
const PLAYER_INVMASS = 0.5;
const PLAYER_WEIGHTLESS = 999999;        // na bola parada o corpo não empurra a bola
const COLOR_WHITE = 0xFFFFFF;
const COLOR_GOLD = 0xFFC300;                 // bola de ouro (prêmio do boss fight)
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
// S: estado do tempo atual (zerado a cada tempo). M: a partida inteira (os 2 tempos).
// Os times da partida são "A" (começou de Red) e "B" (começou de Blue). No 2º tempo eles trocam
// de cor (!swap automático), então quem é Red no 2º tempo é o time B.
let M = newMatch();
function newMatch() {
  return { lances: [], rec: null, half: 1, nextHalf: false, flip: false, goals: { A: 0, B: 0 }, xg: { A: 0, B: 0 }, stats: {}, cards: {}, sentOff: new Set(), dead: new Set(), deadInfo: {} };
}
// flip: o "universo paralelo" trocou os times de cor no meio do tempo
const groupOf = (color) => (((M.half === 1) !== M.flip) === (color === RED) ? "A" : "B");
const colorOfGroup = (g) => (((M.half === 1) !== M.flip) === (g === "A") ? RED : BLUE);
// Placar somando os dois tempos, pela cor de AGORA ({ red, blue })
function totalScore() {
  return { red: M.goals[groupOf(RED)], blue: M.goals[groupOf(BLUE)] };
}
function totalXg() {
  return { red: M.xg[groupOf(RED)] + S.xg[RED], blue: M.xg[groupOf(BLUE)] + S.xg[BLUE] };
}
const halfLabel = () => (CONFIG.halves > 1 ? (M.half === 1 ? "1º tempo" : "2º tempo") : "partida");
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
    events: {},              // eventos da partida ativos: nome -> { until } (normalmente 1; o "caos" liga 3)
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
    slides: {},              // carrinhos em andamento: id -> { until, recoverUntil, resolved }
    frozen: {},              // batata quente: id -> frame em que descongela
    bomb: null, dog: null, ufo: null, star: null, crowdTeam: null, magnetOn: false,
    abducted: [],            // sequestrados pelo OVNI: [{ id, name, team, returnAt }]
    virus: null,             // vírus: ids dos infectados
    world: null, mutation: null, boss: null,   // eventos lendários
    lastStopTick: 0,         // último gol/bola parada (a volta no tempo só usa lance corrido)
    slideCooldown: {},       // id -> frame em que pode dar outro carrinho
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
  return (M.stats[name] = M.stats[name] || { g: 0, a: 0, gc: 0 });   // soma os 2 tempos
}

function registerTouch(p) {
  S.ballPower = 0;                     // força do último chute (o boss fight usa: bolada com power tira mais vida)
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
// Segurar o X por staminaChargeSeconds carrega a stamina.
// Ao SOLTAR o X com a stamina pronta, o jogador ganha a arrancada (o avatar conta 3, 2, 1).
// Depois vem um cooldown em que não dá para carregar. Se o jogador tentar (segurar o X)
// no cooldown, o avatar mostra quanto falta (só o número).
// Soltar antes de carregar não dá nada; é preciso carregar de novo.
// Os tempos ficam no CONFIG (staminaChargeSeconds, staminaSeconds, staminaCooldownSeconds).
// A arrancada é uma "gravidade" no disco do jogador na direção em que ele corre:
// o motor do Haxball reescreve a velocidade máxima a cada frame, mas não a gravidade.

// Forças nos jogadores: arrancada da stamina (a favor do movimento) e chuva (contra o movimento)
function staminaTick() {
  const raining = matchEventActive("rain"), snowing = matchEventActive("snow");
  if (!CONFIG.stamina && !Object.keys(S.events).length && !Object.keys(S.stamina).length && !Object.keys(S.slides).length &&
      !Object.keys(S.frozen).length) return;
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
    if (snowing) push += CONFIG.snowSlide;                           // neve: escorrega
    if (slideRecovering(p.id)) push -= CONFIG.tackleRecoveryDrag;   // levantando do carrinho
    if (S.crowdTeam === p.team && matchEventActive("crowdPush")) push += CONFIG.crowdPushBoost;   // empurrão da torcida
    if (starPower(p.id, "speed")) push += CONFIG.starSpeedBoost;     // estrela: super velocidade
    if (isInfected(p.id)) push -= CONFIG.virusDrag;                  // vírus: infectado fica lento
    const mut = mutationOf(p.id);                                    // mutação genética
    if (mut === "turbo") push += 0.03;
    if (mut === "snail") push -= 0.03;
    const frozen = isFrozen(p.id);
    if (frozen) push = -0.118;                                       // batata quente: congelado
    let gx = 0, gy = 0;
    const sp = Math.hypot(d.xspeed, d.yspeed);
    if (push !== 0 && sp > (frozen ? 0.02 : 0.3)) { gx = (d.xspeed / sp) * push; gy = (d.yspeed / sp) * push; }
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
  if (S.tick < st.boostUntil) return String(Math.ceil((st.boostUntil - S.tick) / 60));
  // ⏳ só aparece se o jogador tentar usar a stamina no cooldown (some 1s depois de soltar o X)
  if (S.tick < st.cooldownUntil && st.triedAt != null && S.tick - st.triedAt < 60) {
    return String(Math.ceil((st.cooldownUntil - S.tick) / 60));
  }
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

// Apertar X duas vezes rápido, longe da bola = pedir a bola (👋 no avatar; não aparece no chat)
const kickHeld = {}, lastPress = {};
function trackKickTaps(ball) {
  for (const p of room.getPlayerList()) {
    if (p.team === 0) continue;
    const d = room.getPlayerDiscProperties(p.id);
    if (!d) continue;
    const held = d.damping < KICK_DAMPING_MARK;
    const pressed = held && !kickHeld[p.id];
    if (pressed && canSlide(p, d, ball)) { startSlide(p, d, ball); kickHeld[p.id] = held; continue; }   // carrinho
    if (pressed && !(S.flagged && S.flagged.has(p.id))) {   // impedido não pede a bola
      const far = Math.hypot(d.x - ball.x, d.y - ball.y) > 60;
      if (far && S.tick - (lastPress[p.id] ?? -999) < 24) {
        showTemp(p.id, "👋", 150);
        lastPress[p.id] = -999;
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
  if (invMass != null && !Number.isFinite(invMass)) {          // conta inválida: não trava o peso da bola
    console.warn("[x11] Peso da bola inválido:", invMass);
    invMass = BALL_INVMASS;
  }
  if (invMass != null && !(Math.abs(invMass - ballLook.invMass) <= 0.0005)) props.invMass = ballLook.invMass = invMass;
  if (color != null && color !== ballLook.color) props.color = ballLook.color = color;
  if (Object.keys(props).length) room.setDiscProperties(BALL, props);
  if (props.color != null) room.setDiscProperties(BALL_SKIN, { color: props.color });
}
function resetBall() {
  ballLook = { invMass: null, color: null };
  setBall(BALL_INVMASS, COLOR_WHITE);
  room.setDiscProperties(BALL, { xgravity: 0, ygravity: 0 });
}
// Bola de ouro: time que ganhou o boss fight chuta com power cheio
const goldTeam = () => (S.goldGroup && matchEventActive("goldBall") ? colorOfGroup(S.goldGroup) : null);
const idleBallColor = () => (goldTeam() ? COLOR_GOLD : COLOR_WHITE);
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
  if (r.kind === "throw") return r.charge || 0;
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
  throw: "do lateral", corner: "do escanteio", goalkick: "do tiro de meta", freekick: "do tiro livre", penalty: "do pênalti",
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
  S.lastStopTick = S.tick;
  for (const sl of Object.values(S.slides || {})) sl.resolved = true;   // bola parou: carrinho no ar não vale
  S.restart = { kind, team, x, y, since: room.getScores().time, ticks: 0, bar: false, warned: {}, taker: opts.taker };
  S.throwCheck = null; S.foul = null;
  S.offsideSet = null; S.exemptPasser = null;
  S.charge = 0; S.holder = null; S.holdTicks = 0;
  S.curve = null; S.outGrace = true;
  hidePowerBar();
  room.setDiscProperties(BALL, { x, y, xspeed: 0, yspeed: 0, xgravity: 0, ygravity: 0 });
  ballLook = { invMass: null, color: null };
  if (kind === "throw") setBall(barMass(kickMass(THROW_MIN)), powerColor(0));   // a força cresce com o tempo
  else setBall(BALL_INVMASS, COLOR_WAITING);
  const bc = kind === "goalkick" ? { x: Math.sign(x) * BOX_CENTER_X, y: 0 } : { x, y };
  if (kind === "throw") {
    // Linha reta a throwLineDistance da lateral; o disco fica do lado de fora (cobre a faixa até a lateral)
    const side = y < 0 ? -1 : 1, lineY = side * (FIELD.y - CONFIG.throwLineDistance);
    room.setDiscProperties(BARRIER, { x: 0, y: lineY + side * THROW_LINE_R, radius: THROW_LINE_R, cMask: teamMask(other(team)) });
    S.restart.zone = { line: true, y: lineY, side };
    clearRestartZone(S.restart.zone, other(team));
  } else {
    const radius = kind === "corner" ? 750 : kind === "goalkick" ? BOX_RADIUS
      : kind === "freekick" ? freekickRadius(team, x, y) : RESTART_RADIUS;
    room.setDiscProperties(BARRIER, {
      x: bc.x, y: bc.y, radius: kind === "penalty" ? 0 : radius, cMask: teamMask(other(team)),
    });
    if (kind !== "penalty") {
      // Para o lado do meio do campo só no tiro de meta e no escanteio. No tiro livre: a borda mais perto.
      const inward = kind === "goalkick" || kind === "corner";
      S.restart.zone = { c: bc, radius, inward };
      clearRestartZone(S.restart.zone, other(team));
    }
  }
  if (kind === "penalty") setupPenalty(team, opts.taker, Math.sign(x) || ATTACK_DIR[team]);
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

// Ponto da borda da zona, DENTRO do campo, para onde vai quem estava dentro dela.
// inward: vai para o lado da zona que dá para o meio do campo (tiro de meta e escanteio),
// puxando um pouco para o lado onde o jogador estava (até 35 graus). Sem inward (tiro livre e lateral): a borda
// mais perto (no tiro livre, a barreira continua entre a bola e o gol; no lateral, vai para o lado, pela linha).
function zoneEdgeSpot(c, radius, x, y, pr, inward) {
  const inField = (px, py) => Math.abs(px) <= FIELD.x - 25 && Math.abs(py) <= FIELD.y - 25;
  const own = Math.hypot(x - c.x, y - c.y) > 1 ? Math.atan2(y - c.y, x - c.x) : null;
  const center = Math.atan2(-c.y, -c.x);
  let base = own == null ? center : own;
  if (inward) {
    let diff = own == null ? 0 : own - center;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    base = center + clamp(diff, -Math.PI * 35 / 180, Math.PI * 35 / 180);
  }
  const R = radius + pr + 12;
  for (let k = 0; k <= 36; k++) {                          // gira de 5 em 5 graus para os dois lados
    for (const sgn of k ? [1, -1] : [1]) {
      const a = base + sgn * k * Math.PI / 36;
      const sx = c.x + Math.cos(a) * R, sy = c.y + Math.sin(a) * R;
      if (inField(sx, sy)) return { x: sx, y: sy };
    }
  }
  return null;
}

// Goleiro dentro da própria grande área (ou atrás do próprio gol): fica onde está.
// Fora dela (por exemplo, na área do adversário), segue a regra de todo mundo.
const gkAtHome = (team, d) => d.x * -ATTACK_DIR[team] > BOX.x0 && Math.abs(d.y) <= BOX.y;

// Está dentro da zona da cobrança? (círculo, ou a faixa entre a linha do lateral e a lateral)
function inZone(zone, x, y, pr) {
  if (zone.line) return (y - zone.y) * zone.side > -(pr + 2);
  return Math.hypot(x - zone.c.x, y - zone.c.y) < zone.radius + pr;
}
// Para onde vai quem está dentro da zona: no lateral, logo antes da linha, na mesma altura do campo (nunca para fora)
function zoneSpot(zone, x, y, pr) {
  if (zone.line) return { x: clamp(x, -FIELD.x + 30, FIELD.x - 30), y: zone.y - zone.side * (pr + 12) };
  return zoneEdgeSpot(zone.c, zone.radius, x, y, pr, zone.inward);
}
// Adversários dentro da zona da cobrança vão para a borda dela, sempre DENTRO do campo.
function clearRestartZone(zone, team) {
  for (const p of teamPlayers(team)) {
    const d = room.getPlayerDiscProperties(p.id);
    if (!d || !inZone(zone, d.x, d.y, d.radius)) continue;
    if (gk[team] === p.id && gkAtHome(team, d)) continue;  // goleiro no próprio gol: o círculo já foi feito para não atrapalhar
    const spot = zoneSpot(zone, d.x, d.y, d.radius);
    if (spot) room.setPlayerDiscProperties(p.id, { x: spot.x, y: spot.y, xspeed: 0, yspeed: 0 });
  }
}

// Quem está fora do campo volta para dentro. Adversário de quem cobra nunca é colocado dentro da
// zona da cobrança: o círculo empurraria ele de volta para fora (era assim que ele ficava preso lá fora).
// Do time que cobra, quem está perto da bola pode ficar fora (é quem vai cobrar).
function pullPlayersIntoField(ball) {
  const r = S.restart, zone = r && r.zone;
  for (const p of room.getPlayerList()) {
    if (p.team === 0) continue;
    const d = room.getPlayerDiscProperties(p.id);
    if (!d || (Math.abs(d.x) <= FIELD.x && Math.abs(d.y) <= FIELD.y)) continue;
    if (gk[p.team] === p.id && gkAtHome(p.team, d)) continue;
    const rival = zone && p.team !== r.team;
    if (!rival && Math.hypot(d.x - ball.x, d.y - ball.y) < 160) continue;
    let x = clamp(d.x, -FIELD.x + 30, FIELD.x - 30), y = clamp(d.y, -FIELD.y + 30, FIELD.y - 30);
    if (rival && inZone(zone, x, y, d.radius + 8)) {
      const spot = zoneSpot(zone, d.x, d.y, d.radius);
      if (spot) { x = spot.x; y = spot.y; }
    }
    room.setPlayerDiscProperties(p.id, { x, y, xspeed: 0, yspeed: 0 });
  }
}

function warnOnce(p, msg) {
  const r = S.restart;
  if (!r.warned[p.id]) { r.warned[p.id] = true; err(msg, p.id); }
}

// Tempo para cobrar (pênalti com pressão da torcida tem menos)
function restartSecondsFor(r) {
  if (r.kind !== "penalty") return CONFIG.restartSeconds;
  return r.event === "crowdPressure" ? CONFIG.crowdPressureSeconds : CONFIG.penaltySeconds;
}

function restartTimeout(r) {
  if (S.shootout && r.kind === "penalty") return shootoutResult(false, `${S.shootout.takerName} não bateu em ${restartSecondsFor(r)} segundos`);
  const to = other(r.team);
  clearPenaltySetup();
  const secs = restartSecondsFor(r);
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
  // Quem ficou fora do campo volta para dentro, fora da zona (só quem vai cobrar pode ficar fora)
  if (r.ticks % 20 === 0 && r.kind !== "penalty") pullPlayersIntoField(ball);
  // Tempo para cobrar: passou, a cobrança é revertida para o outro time
  r.live = (r.live || 0) + 1;
  const limit = restartSecondsFor(r) * 60;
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
    // Força do lateral: sobe até o máximo e desce de novo, sem parar (a cor da bola mostra:
    // branca > verde > amarela > vermelha). É preciso acertar a hora, como na barra das outras cobranças.
    // Só carrega enquanto alguém do time que cobra está encostado na bola (sobe e desce, para acertar a hora).
    // Se a pessoa sair de perto, a força volta devagar para zero (bola branca) em vez de continuar carregando.
    const touching = teamPlayers(r.team).some((p) => {
      const d = room.getPlayerDiscProperties(p.id);
      return d && Math.hypot(d.x - ball.x, d.y - ball.y) - d.radius - ball.radius < 4;
    });
    r.charge = r.charge || 0;
    if (touching) {
      r.charge += (r.chargeDir || 1) / (CONFIG.throwChargeSeconds * 60);
      if (r.charge >= 1) { r.charge = 1; r.chargeDir = -1; }
      else if (r.charge <= 0) { r.charge = 0; r.chargeDir = 1; }
    } else {
      r.charge = Math.max(0, r.charge - 1 / (Math.max(0.1, CONFIG.throwDecaySeconds) * 60));
      r.chargeDir = 1;                       // quando voltar a encostar, sobe de novo
    }
    setBall(barMass(kickMass(THROW_MIN + (THROW_MAX - THROW_MIN) * r.charge)), powerColor(r.charge));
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
    // Encostar com o corpo não leva a bola: se ela foi arrastada (sem chute), volta para o lugar.
    // (Não a cada frame: na sala real o comando chega alguns frames depois e poderia anular um chute.)
    if (Math.hypot(ball.x - r.x, ball.y - r.y) > 15 && r.ticks - (r.fixedAt || -999) > 20) {
      r.fixedAt = r.ticks;
      room.setDiscProperties(BALL, { x: r.x, y: r.y, xspeed: 0, yspeed: 0 });
      return;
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
  if (r.bar) setBall(barMass(kickMass(0.8 + 3.0 * restartPower(r))), null);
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
  if (kicker && (r.bar || r.kind === "throw") && r.kind !== "penalty") {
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

// Curva (comba): uma "gravidade" na bola logo depois do chute.
//   tiro livre e power no vermelho: andar de lado na hora do chute faz a bola curvar para esse lado;
//   tiro de meta: curva leve pelo movimento do goleiro;
//   escanteio: curva fixa puxando para o gol (dá gol olímpico).
// Evento "ventania" (strongCurve): multiplica a curva do chute por CONFIG.strongCurveMultiplier.
const CURVE_STYLE = {
  //          força por velocidade de lado, limite, duração (frames), quanto diminui por frame
  goalkick: { factor: 0.012, cap: 0.03, ticks: 50, decay: 0.983 },
  freekick: { factor: () => CONFIG.freekickCurve, cap: () => CONFIG.freekickCurve * 2.5, ticks: 90, decay: 0.99 },
  power:    { factor: () => CONFIG.powerCurve, cap: () => CONFIG.powerCurve * 2.5, ticks: 80, decay: 0.99 },
  corner:   { factor: 0.012, cap: 0.03, ticks: 120, decay: 1 },
};
const val = (v) => (typeof v === "function" ? v() : v);
function startCurve(kicker, kind, event) {
  const b = room.getDiscProperties(BALL);
  const p = room.getPlayerDiscProperties(kicker.id);
  const sp = Math.hypot(b.xspeed, b.yspeed);
  const style = CURVE_STYLE[kind];
  if (!p || !style || sp < 0.1) return;
  const dx = b.xspeed / sp, dy = b.yspeed / sp;
  // Comba pelo movimento do jogador de lado na hora do chute
  const along = p.xspeed * dx + p.yspeed * dy;
  const factor = val(style.factor), cap = val(style.cap);
  let gx = (p.xspeed - along * dx) * factor, gy = (p.yspeed - along * dy) * factor;
  const g = Math.hypot(gx, gy);
  if (g > cap) { gx *= cap / g; gy *= cap / g; }
  const ticks = style.ticks, decay = style.decay;
  // Escanteio: curva fixa e suave puxando para o gol (constante por 2 s: aparece mais no fim, como num gol olímpico)
  if (kind === "corner" && CONFIG.cornerCurve > 0) {
    let nx = Math.sign(b.x) * FIELD.x - b.x, ny = -b.y;      // direção do centro do gol
    const a = nx * dx + ny * dy;
    nx -= a * dx; ny -= a * dy;                               // só a parte de lado (perpendicular ao chute)
    const nl = Math.hypot(nx, ny);
    if (nl > 0.001) { gx += (nx / nl) * CONFIG.cornerCurve; gy += (ny / nl) * CONFIG.cornerCurve; }
  }
  if (event === "strongCurve") { gx *= CONFIG.strongCurveMultiplier; gy *= CONFIG.strongCurveMultiplier; }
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
  {
    name: "crowdPressure",
    kinds: ["penalty"],
    chance: () => CONFIG.crowdPressureChance,
    message: () => `[📢] PRESSÃO DA TORCIDA! O cobrador tem só ${CONFIG.crowdPressureSeconds}s para bater.`,
  },
];
const PERFECT_POWER = 1;   // falta perfeita: 100%

// ---------- Eventos da partida (duram um tempo) ----------
// Sorteados UMA VEZ no começo de cada partida: se o evento vai acontecer e em que minuto.
// Caem entre o 1º minuto e o penúltimo. Só um ativo por vez (o segundo espera o primeiro acabar).
const MATCH_EVENTS = [
  {
    name: "superStamina",
    label: "Super stamina",
    chance: () => CONFIG.superStaminaChance,
    duration: () => CONFIG.superStaminaDuration,
    start: () => alert(`[⚡] EVENTO RARO: SUPER STAMINA! Por ${CONFIG.superStaminaDuration}s, a arrancada dura ${CONFIG.superStaminaSeconds} segundos.`),
    end: () => info("[⚡] Acabou a super stamina. A arrancada volta ao normal."),
  },
  {
    name: "rain",
    label: "Chuva",
    chance: () => CONFIG.rainChance,
    ready: () => !S.boss,                        // a espada do chefão usa os discos das gotas
    duration: () => CONFIG.rainDuration,
    start: () => {
      weather = WEATHER.rain;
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
  {
    name: "snow",
    label: "Neve",
    chance: () => CONFIG.snowChance,
    ready: () => !S.boss,
    duration: () => CONFIG.snowDuration,
    start: () => {
      weather = WEATHER.snow;
      alert(`[❄️] EVENTO RARO: COMEÇOU A NEVAR! Por ${CONFIG.snowDuration}s o gramado congela: todo mundo escorrega (difícil frear e virar) e a bola desliza mais.`);
      room.setDiscProperties(BALL, { damping: CONFIG.snowBallDamping });
      startRainDrops();
    },
    end: () => {
      info("[🌤️] A neve parou. O gramado volta ao normal.");
      room.setDiscProperties(BALL, { damping: BALL_DAMPING });
    },
  },
  { name: "dog", label: "Cachorro Kakalvo", chance: () => CONFIG.dogChance, duration: () => 15,
    start: dogStart, tick: dogTick, end: dogEnd },
  { name: "ufo", label: "Abdução (OVNI)", chance: () => CONFIG.ufoChance, duration: () => CONFIG.ufoDuration,
    start: ufoStart, tick: ufoTick, end: ufoEnd },
  { name: "star", label: "Estrela", chance: () => CONFIG.starChance, duration: () => CONFIG.starSeconds,
    start: starStart, tick: starTick, end: starEnd },
  { name: "hotPotato", label: "Batata quente", chance: () => CONFIG.hotPotatoChance,
    duration: () => CONFIG.bombSeconds + CONFIG.bombFreezeSeconds + 1, start: bombStart, tick: bombTick, end: bombEnd },
  { name: "rewind", label: "Volta no tempo", chance: () => CONFIG.rewindChance, duration: () => 2,
    ready: rewindReady, start: rewindStart, end: () => {} },
  { name: "strictRef", label: "Juiz rigoroso", chance: () => CONFIG.strictRefChance, duration: () => CONFIG.strictRefDuration,
    start: () => alert(`[🟨] JUIZ RIGOROSO! Por ${CONFIG.strictRefDuration / 60} minutos, segurar quem está com a bola por ${String(CONFIG.strictRefFoulSeconds).replace(".", ",")}s já é falta.`),
    end: () => info("[🟨] O juiz voltou ao normal.") },
  { name: "letPlay", label: "Juiz deixa o jogo correr", chance: () => CONFIG.letPlayChance, duration: () => CONFIG.letPlayDuration,
    start: () => alert(`[🙈] O JUIZ DEIXA O JOGO CORRER! Por ${CONFIG.letPlayDuration}s, falta por segurar não é marcada.`),
    end: () => info("[🙈] O juiz voltou a marcar as faltas.") },
  { name: "noPower", label: "Sem power", chance: () => CONFIG.noPowerChance, duration: () => CONFIG.noPowerDuration,
    start: () => alert(`[🚫] SEM POWER! Por ${CONFIG.noPowerDuration}s o powershot não carrega. Só toque de bola!`),
    end: () => info("[🚫] O powershot voltou.") },
  { name: "quake", label: "Terremoto", chance: () => CONFIG.quakeChance, duration: () => CONFIG.quakeSeconds,
    start: () => alert(`[🌋] TERREMOTO! O estádio está tremendo por ${CONFIG.quakeSeconds}s. Ninguém controla nada direito!`),
    tick: quakeTick, end: () => info("[🌋] O tremor passou.") },
  { name: "virus", label: "Vírus", chance: () => CONFIG.virusChance, duration: () => CONFIG.virusSeconds,
    start: virusStart, tick: virusTick, end: virusEnd },
  { name: "chaos", label: "Caos absoluto", chance: () => CONFIG.chaosChance, duration: () => 1,
    start: chaosStart, end: () => {} },
  { name: "worldEnd", label: "Fim do mundo", chance: () => CONFIG.legendaryChance,
    duration: () => CONFIG.worldShrinkSeconds + CONFIG.worldHoldSeconds + CONFIG.worldReturnSeconds + 2,
    ready: parallelReady, start: worldStart, tick: worldTick, end: worldEnd },
  { name: "parallel", label: "Universo paralelo", chance: () => CONFIG.legendaryChance, duration: () => 2,
    ready: parallelReady, start: parallelStart, end: () => {} },
  { name: "mutation", label: "Mutação genética", chance: () => CONFIG.legendaryChance, duration: () => CONFIG.mutationSeconds,
    start: mutationStart, end: mutationEnd },
  // Prêmio do boss fight (não é sorteado: só acontece quando o chefão cai)
  { name: "goldBall", label: "Bola de ouro", chance: () => 0, duration: () => CONFIG.bossGoldSeconds,
    start: () => { ballLook.color = null; setBall(null, idleBallColor()); },
    end: () => { S.goldGroup = null; ballLook.color = null; setBall(null, COLOR_WHITE); info("[🟡] A bola de ouro acabou."); } },
  { name: "boss", label: "Boss fight", chance: () => CONFIG.legendaryChance, duration: () => CONFIG.bossSeconds,
    start: bossStart, tick: bossTick, end: bossEnd },
  { name: "crowdPush", label: "Empurrão da torcida", chance: () => CONFIG.crowdPushChance, duration: () => CONFIG.crowdPushDuration,
    ready: () => losingByTwo() != null, start: crowdStart,
    end: () => { S.crowdTeam = null; info("[📣] A torcida se acalmou."); } },
];
const BALL_DAMPING = 0.99;

// ---------- Eventos novos (dez/2026) ----------
// Cada evento da partida tem: name, label (nome na votação), chance (por partida), duration (s),
// start(), end(), e opcionalmente tick() (a cada frame enquanto ativo) e ready() (se não estiver
// pronto na hora sorteada, espera mais um pouco).

// Neve: reaproveita as gotas da chuva (riscos curtos e lentos) e deixa o gramado escorregadio
// drops: quais gotas usa. Chuva: só as azuis. Neve: as brancas (flocos) + as azuis bem curtinhas (pontinhos de gelo).
const WEATHER = {
  rain: { len: () => 34, vx: 3, vy: 22, drops: Array.from({ length: RAIN_BLUE }, (_, i) => i).filter((i) => !FX.dogDrops.has(i)) },
  snow: { len: (i) => (i >= RAIN_BLUE ? 10 : 3), vx: 1.4, vy: 4.5,
    drops: Array.from({ length: RAIN_DROPS }, (_, i) => i).filter((i) => !FX.barDrops.has(i) && !FX.swordDrops.has(i) && !FX.dogDrops.has(i)) },   // sem os flocos da espada, da barra do boss e do Kakalvo
};
let weather = WEATHER.rain;

// Juiz: tempo de contato para a falta por segurar (o "juiz rigoroso" marca mais rápido)
const foulSecondsNow = () => (matchEventActive("strictRef") ? CONFIG.strictRefFoulSeconds : CONFIG.foulSeconds);

// Cachorro Kakalvo: entra pela lateral mais perto da bola, corre direto até ela, dá UMA cabeçada e sai correndo
// pela lateral. Coisa rápida: se a bola parar (cobrança, gol) ou ele não chegar em chaseSeconds, vai embora sem
// encostar. A cabeçada é do script (a cabeça não colide com nada): a bola sai na direção em que ele corria.
// Desenho (DOG_DRAW): a posição de cada parte só é mandada UMA vez, na entrada (fora do campo). Depois, só velocidade,
// sempre de todas as partes no mesmo frame: na sala real o comando chega alguns frames depois, e mandar a posição
// de novo faria ele voltar para trás ("tranco"); mexer só numa parte faria ele "desmontar".
// Para virar de lado, cada ponto ganha uma velocidade extra por flipTicks frames, até chegar no lado espelhado.
function dogParts() {
  const f = 1, E = DOG_DRAW.eye, parts = [];
  DOG_DRAW.lines.forEach((l, i) => { parts.push([FX.dogPts[2 * i], l.a[0], l.a[1]], [FX.dogPts[2 * i + 1], l.b[0], l.b[1]]); });
  parts.push([FX.dogEye[0], E.x, E.y], [FX.dogEye[1], E.x + E.look, E.y]);
  return parts;   // [disco, x, y] olhando para a direita
}
function dogStart() {
  const b = room.getDiscProperties(BALL) || { x: 0, y: 0 };
  const side = b.y < 0 ? -1 : 1, x = clamp(b.x + (Math.random() * 2 - 1) * 300, -FIELD.x + 100, FIELD.x - 100);
  const y = side * 1290, vx = 0, vy = -side * DOG_DRAW.speed, f = b.x >= x ? 1 : -1, E = DOG_DRAW.eye;
  clearRainDrops();
  S.dog = { face: f, since: S.tick, phase: "chase", vx, vy, flipUntil: 0 };
  room.setDiscProperties(FX.dog, { x, y, xspeed: vx, yspeed: vy });
  for (const [d, px, py] of dogParts()) {
    const eye = d === FX.dogEye[0] ? { radius: E.r, color: 0xFFFFFF } : d === FX.dogEye[1] ? { radius: E.pupil, color: 0x000000 } : { radius: 0, color: -1 };
    room.setDiscProperties(d, Object.assign({ x: x + f * px, y: y + py, xspeed: vx, yspeed: vy }, eye));
  }
  alert("[🐕] KAKALVO INVADIU O CAMPO! Ele foi direto na bola!");
}
// Muda o rumo: só velocidade, de todas as partes, no mesmo frame. Se mudou de lado, vira (desliza até o espelho).
function dogSteer(vx, vy) {
  const sd = S.dog, K = DOG_DRAW.flipTicks;
  sd.vx = vx; sd.vy = vy;
  room.setDiscProperties(FX.dog, { xspeed: vx, yspeed: vy });
  const turn = Math.abs(vx) > 0.5 && (vx > 0 ? 1 : -1) !== sd.face;
  if (turn) { sd.face = -sd.face; sd.flipUntil = S.tick + K; }
  for (const [d, px] of dogParts()) {
    // virando: anda -2·px (no lado antigo) em K frames além da velocidade do corpo
    const extra = turn ? (2 * sd.face * px) / K : 0;
    room.setDiscProperties(d, { xspeed: vx + extra, yspeed: vy });
  }
}
function dogLeave(msg) {
  const sd = S.dog;
  sd.phase = "leave";
  const d = room.getDiscProperties(FX.dog), side = d && d.y < 0 ? -1 : 1;
  sd.leaveVx = sd.vx * 0.4; sd.leaveVy = side * DOG_DRAW.speed * 1.5;
  if (S.tick >= sd.flipUntil) dogSteer(sd.leaveVx, sd.leaveVy);
  if (msg) info(msg);
}
function dogTick() {
  const sd = S.dog, d = room.getDiscProperties(FX.dog), b = room.getDiscProperties(BALL);
  if (!d || !sd) return;
  const L = DOG_DRAW, age = S.tick - sd.since;
  if (sd.flipUntil && S.tick === sd.flipUntil) dogSteer(sd.vx, sd.vy);   // terminou de virar: tira a velocidade extra
  if (S.tick < sd.flipUntil || age < 10) return;           // virando / o comando da entrada ainda está chegando
  if (sd.phase === "chase") {
    if (!b || S.restart || S.afterGoal) return dogLeave("[🐕] A bola parou e o Kakalvo foi embora.");
    if (age > L.chaseSeconds * 60) return dogLeave("[🐕] Kakalvo cansou de correr atrás da bola e foi embora.");
    const dx = b.x - d.x, dy = b.y - d.y, dist = Math.hypot(dx, dy) || 1;
    if (dist < L.reach) {                                    // chegou: cabeçada (uma vez só) e vai embora
      const sp = Math.hypot(sd.vx, sd.vy) || 1;
      S.curve = null;
      room.setDiscProperties(BALL, { xspeed: (sd.vx / sp) * L.headbutt, yspeed: (sd.vy / sp) * L.headbutt });
      return dogLeave("[🐕] Kakalvo deu uma cabeçada na bola e saiu correndo!");
    }
    // Corrige o rumo (perto da bola, mais vezes), só se mudou de verdade
    if (age % L.syncTicks === 0 || (dist < L.speed * L.syncTicks && age % 5 === 0)) {
      const vx = (dx / dist) * L.speed, vy = (dy / dist) * L.speed;
      if (Math.hypot(vx - sd.vx, vy - sd.vy) > 0.4) dogSteer(vx, vy);
    }
    return;
  }
  if (sd.leaveVx != null && (sd.vx !== sd.leaveVx || sd.vy !== sd.leaveVy)) dogSteer(sd.leaveVx, sd.leaveVy);
  if (Math.abs(d.y) > 1320) S.events.dog.until = S.tick;    // saiu do campo
}
function dogEnd() {
  room.setDiscProperties(FX.dog, { x: 9999, y: 9999, xspeed: 0, yspeed: 0 });
  for (const d of [...FX.dogPts, ...FX.dogEye]) room.setDiscProperties(d, { x: 9999, y: 9999, xspeed: 0, yspeed: 0, radius: 0, color: -1 });
  S.dog = null;
}

// Abdução: um OVNI cruza o campo. Num momento sorteado ele mergulha e leva a bola (que cai em outro
// lugar) ou um jogador de linha (fica no spec por ufoAbductSeconds e volta num ponto aleatório). 50% cada.
// Move o OVNI e as luzes juntos: mesma posição de referência e mesma velocidade, na mesma hora.
function ufoMove(x, y, xspeed, yspeed) {
  room.setDiscProperties(FX.ufo, { x, y, xspeed, yspeed });
  const so = S.ufo;
  if (so) { so.x = x; so.y = y; so.vx = xspeed; so.vy = yspeed; so.at = S.tick; }
  ufoLights(true);
}
// Muda o rumo do OVNI: SÓ a velocidade, dele e das luzes, no mesmo frame. Mandar a posição de novo faria ele voltar
// para trás (o comando chega alguns frames depois, e a posição já seria velha): o "tranco".
function ufoSteer(xspeed, yspeed) {
  const so = S.ufo;
  so.vx = xspeed; so.vy = yspeed;
  for (const d of [FX.ufo, ...FX.ufoLights, ...FX.ufoDome]) room.setDiscProperties(d, { xspeed, yspeed });
}
// Luzes do OVNI: a cada blinkTicks as cores andam uma lâmpada em volta do anel (parece que giram e piscam).
// all = true: reposiciona também a cúpula (quando o OVNI muda de direção).
function ufoLights(all) {
  const so = S.ufo;
  if (!so || so.x == null) return;
  const L = UFO_LIGHTS, n = FX.ufoLights.length, dt = S.tick - so.at;
  const x = so.x + so.vx * dt, y = so.y + so.vy * dt, step = Math.floor(S.tick / L.blinkTicks);
  // Posição só junto com o OVNI (all): na sala real comandos de frames diferentes chegam com atrasos diferentes.
  FX.ufoLights.forEach((d, k) => {
    const a = (2 * Math.PI * k) / n, color = L.colors[(k + step) % L.colors.length];
    if (!all) { room.setDiscProperties(d, { color }); return; }
    room.setDiscProperties(d, { x: x + Math.cos(a) * L.ring, y: y + Math.sin(a) * L.ring, xspeed: so.vx, yspeed: so.vy,
      radius: L.r, color });
  });
  if (all) {
    FX.ufoDome.forEach((d, i) => room.setDiscProperties(d, { x, y, xspeed: so.vx, yspeed: so.vy,
      radius: i === 0 ? L.dome : 0, color: i === 0 ? L.domeColor : -1 }));
  }
  so.lightStep = step;
}
function ufoHideLights() {
  for (const d of [...FX.ufoLights, ...FX.ufoDome]) {
    room.setDiscProperties(d, { x: 9999, y: 9999, xspeed: 0, yspeed: 0, radius: 0, color: -1 });
  }
}
function ufoStart() {
  const dir = Math.random() < 0.5 ? 1 : -1, y = (Math.random() * 2 - 1) * 700;
  const v = 4000 / (CONFIG.ufoDuration * 60);
  clearRainDrops();
  S.ufo = { phase: "fly", dir, v, actAt: S.tick + Math.floor((6 + Math.random() * 14) * 60) };
  ufoMove(-dir * 2000, y, dir * v, 0);
  alert("[🛸] UM OVNI APARECEU SOBRE O ESTÁDIO! Ele veio buscar alguma coisa...");
}
// Goleiro nunca é levado (a partida pausaria sem goleiro). Sem jogador de linha em campo, leva a bola.
// O admin pode escolher o alvo no teste: !evento ovni jogador / !evento ovni bola.
function ufoTarget() {
  const players = room.getPlayerList().filter((p) => p.team !== 0 && gk[p.team] !== p.id);
  const force = S.ufo && S.ufo.force;
  const wantPlayer = force ? force === "player" : Math.random() < CONFIG.ufoAbductChance;
  if (wantPlayer && players.length) {
    return { kind: "player", id: players[Math.floor(Math.random() * players.length)].id };
  }
  return { kind: "ball", noPlayers: wantPlayer && !players.length };
}
function ufoTick() {
  const so = S.ufo, u = room.getDiscProperties(FX.ufo);
  if (!so || !u) return;
  if (Math.floor(S.tick / UFO_LIGHTS.blinkTicks) !== so.lightStep) ufoLights(false);
  if (so.phase === "fly") {
    if (S.tick < so.actAt || S.restart || S.afterGoal) return;
    so.phase = "dive"; so.target = ufoTarget(); so.diveUntil = S.tick + 90;
  }
  if (so.phase !== "dive") return;
  const tp = so.target.kind === "ball" ? room.getDiscProperties(BALL) : room.getPlayerDiscProperties(so.target.id);
  if (!tp || (so.target.kind === "ball" && (S.restart || S.afterGoal))) { ufoLeave(); return; }   // alvo sumiu
  const dist = Math.hypot(tp.x - u.x, tp.y - u.y);
  if (dist < 25 || S.tick >= so.diveUntil) { ufoAbduct(so.target); ufoLeave(); return; }
  if (S.tick % 6 === 0) {                        // mergulha na direção do alvo
    const sp = Math.max(8, dist / 15);
    ufoSteer(((tp.x - u.x) / dist) * sp, ((tp.y - u.y) / dist) * sp);
  }
}
function ufoAbduct(t) {
  if (t.kind === "ball") {
    const x = (Math.random() * 2 - 1) * (BOX.x0 - 100), y = (Math.random() * 2 - 1) * (FIELD.y - 150);
    S.curve = null;
    room.setDiscProperties(BALL, { x, y, xspeed: 0, yspeed: 0, xgravity: 0, ygravity: 0 });
    alert("[🛸] O OVNI ABDUZIU A BOLA! Ela caiu em outro lugar do campo." +
      (t.noPlayers ? " (Ele queria um jogador, mas só tinha goleiro em campo.)" : ""));
    return;
  }
  const p = room.getPlayer(t.id);
  if (!p || p.team === 0) return;
  S.abducted.push({ id: p.id, name: p.name, team: p.team, returnAt: S.tick + CONFIG.ufoAbductSeconds * 60 });
  room.setPlayerTeam(p.id, 0);
  alert(`[🛸] O OVNI SEQUESTROU ${p.name}! Ele volta em ${CONFIG.ufoAbductSeconds}s, em algum lugar do campo.`);
}
function ufoLeave() {                            // vai embora para o lado de onde estava indo
  const so = S.ufo;
  so.phase = "leave";
  const u = room.getDiscProperties(FX.ufo);
  ufoSteer(so.dir * 12, 0);
  S.events.ufo.until = Math.min(S.events.ufo.until, S.tick + 5 * 60);
}
// Devolve os sequestrados (na hora certa, ou todos de uma vez no fim do tempo / nos pênaltis)
function returnAbducted(all) {
  if (!S.abducted.length) return;
  const keep = [];
  for (const a of S.abducted) {
    if (!all && S.tick < a.returnAt) { keep.push(a); continue; }
    const p = room.getPlayer(a.id);
    if (!p || p.team !== 0 || afk.has(a.id)) continue;          // saiu, já voltou ou ficou AFK
    if (teamPlayers(a.team).length >= CONFIG.playersPerTeam) {
      info(`[🛸] ${a.name} voltou do OVNI, mas o ${TEAM_NAME[a.team]} está cheio. Ficou no spec.`);
      continue;
    }
    room.setPlayerTeam(a.id, a.team);
    if (!all) {
      const x = (Math.random() * 2 - 1) * (FIELD.x - 150), y = (Math.random() * 2 - 1) * (FIELD.y - 150);
      room.setPlayerDiscProperties(a.id, { x, y, xspeed: 0, yspeed: 0 });
    }
    info(`[🛸] ${a.name} foi devolvido pelo OVNI!`);
  }
  S.abducted = keep;
}

function ufoEnd() {
  room.setDiscProperties(FX.ufo, { x: 9999, y: 9999, xspeed: 0, yspeed: 0 });
  ufoHideLights();
  S.ufo = null;
  info("[🛸] O OVNI foi embora.");
}

// Estrela: aparece num ponto do campo; quem pegar primeiro ganha um poder por starPowerSeconds
const STAR_POWERS = {
  speed: "SUPER VELOCIDADE",
  shot: "SUPER CHUTE (power cheio na hora)",
  magnet: "BOLA GRUDADA NO PÉ",
};
function starStart() {
  const x = (Math.random() * 2 - 1) * 900, y = (Math.random() * 2 - 1) * 800;
  room.setDiscProperties(FX.star, { x, y, xspeed: 0, yspeed: 0 });
  S.star = { x, y, power: null };
  alert("[⭐] APARECEU UMA ESTRELA NO CAMPO! Quem pegar primeiro ganha um poder.");
}
function starTick() {
  const st = S.star;
  if (!st) return;
  if (!st.power) {
    for (const p of room.getPlayerList()) {
      if (p.team === 0) continue;
      const d = room.getPlayerDiscProperties(p.id);
      if (!d || Math.hypot(d.x - st.x, d.y - st.y) > d.radius + 14) continue;
      const kinds = Object.keys(STAR_POWERS), kind = kinds[Math.floor(Math.random() * kinds.length)];
      st.power = { id: p.id, kind };
      room.setDiscProperties(FX.star, { x: 9999, y: 9999 });
      S.events.star.until = S.tick + CONFIG.starPowerSeconds * 60;
      showTemp(p.id, "⭐", CONFIG.starPowerSeconds * 60);
      alert(`[⭐] ${p.name} pegou a estrela: ${STAR_POWERS[kind]} por ${CONFIG.starPowerSeconds}s!`);
      return;
    }
    return;
  }
  if (st.power.kind === "magnet") magnetTick(st.power.id);
}
// Ímã: com a bola perto e sem ninguém mais perto, ela é puxada de leve para o pé dele
function magnetTick(id) {
  if (S.tick % 3) return;
  const d = room.getPlayerDiscProperties(id), b = room.getDiscProperties(BALL);
  let pull = null;
  if (d && b && !S.restart && !S.curve) {
    const gap = Math.hypot(b.x - d.x, b.y - d.y) - d.radius - b.radius;
    if (gap > 1 && gap < 70) {
      const len = Math.hypot(d.x - b.x, d.y - b.y);
      pull = { x: ((d.x - b.x) / len) * 0.06, y: ((d.y - b.y) / len) * 0.06 };
    }
  }
  if (pull) { room.setDiscProperties(BALL, { xgravity: pull.x, ygravity: pull.y }); S.magnetOn = true; }
  else if (S.magnetOn) { room.setDiscProperties(BALL, { xgravity: 0, ygravity: 0 }); S.magnetOn = false; }
}
const starPower = (id, kind) => !!(S.star && S.star.power && S.star.power.id === id && S.star.power.kind === kind);
function starEnd() {
  room.setDiscProperties(FX.star, { x: 9999, y: 9999 });
  if (S.magnetOn) { room.setDiscProperties(BALL, { xgravity: 0, ygravity: 0 }); S.magnetOn = false; }
  const had = S.star && S.star.power;
  S.star = null;
  info(had ? "[⭐] O poder da estrela acabou." : "[⭐] Ninguém pegou a estrela, e ela sumiu.");
}

// Batata quente: um jogador vira 💣. Encostando num adversário, a bomba passa para ele.
// Quando o tempo acaba, quem estiver com ela fica congelado por alguns segundos.
function bombPickFirst() {
  const list = room.getPlayerList().filter((p) => p.team !== 0 && gk[p.team] !== p.id);
  return list.length ? list[Math.floor(Math.random() * list.length)] : null;
}
function bombStart() {
  const p = bombPickFirst();
  if (!p) { S.events.hotPotato.until = S.tick; return; }
  S.bomb = { holder: p.id, until: S.tick + CONFIG.bombSeconds * 60, immuneUntil: S.tick + 60, shown: null };
  alert(`[💣] BATATA QUENTE! ${p.name} está com a bomba. Encoste num adversário para passar. ${CONFIG.bombSeconds}s até explodir!`);
}
function bombTick() {
  const bomb = S.bomb;
  if (!bomb || bomb.exploded) return;
  let holder = room.getPlayer(bomb.holder);
  if (!holder || holder.team === 0) {                     // saiu: a bomba vai para outro
    const p = bombPickFirst();
    if (!p) { S.events.hotPotato.until = S.tick; return; }
    bomb.holder = p.id; holder = p;
    info(`[💣] A bomba foi para ${p.name}!`);
  }
  const secs = Math.max(0, Math.ceil((bomb.until - S.tick) / 60));
  if (bomb.shown !== secs) { bomb.shown = secs; showTemp(holder.id, "💣" + secs, 70); }
  if (S.tick >= bomb.until) {
    bomb.exploded = true;
    S.frozen[holder.id] = S.tick + CONFIG.bombFreezeSeconds * 60;
    showTemp(holder.id, "🥶", CONFIG.bombFreezeSeconds * 60);
    S.events.hotPotato.until = S.tick + CONFIG.bombFreezeSeconds * 60;
    alert(`[💥] A BOMBA EXPLODIU com ${holder.name}! Congelado por ${CONFIG.bombFreezeSeconds}s.`);
    return;
  }
  if (S.tick < bomb.immuneUntil) return;
  const d = room.getPlayerDiscProperties(holder.id);
  if (!d) return;
  for (const o of teamPlayers(other(holder.team))) {
    const od = room.getPlayerDiscProperties(o.id);
    if (!od || Math.hypot(od.x - d.x, od.y - d.y) - od.radius - d.radius > 1.5) continue;
    bomb.holder = o.id; bomb.immuneUntil = S.tick + 60; bomb.shown = null;
    tempAvatar[holder.id] = { text: null, until: 0 };
    info(`[💣] ${holder.name} passou a bomba para ${o.name}!`);
    return;
  }
}
function bombEnd() { S.bomb = null; }
const isFrozen = (id) => (S.frozen[id] || 0) > S.tick;

// Volta no tempo: todo mundo (e a bola) volta para onde estava 5 segundos antes.
// Usa o histórico de posições (guardado a cada 1/12 s). Só acontece com a bola rolando há pelo menos 6 s
// (sem gol nem bola parada no meio), senão espera.
const REWIND_SECONDS = 5;
function rewindReady() {
  return !S.restart && !S.afterGoal && S.tick - S.lastStopTick > (REWIND_SECONDS + 1) * 60 &&
    gifFrames.length > REWIND_SECONDS * GIF_FPS;
}
function rewindStart() {
  const idx = gifFrames.length - 1 - REWIND_SECONDS * GIF_FPS;
  const fr = gifFrames[idx];
  room.setDiscProperties(BALL, { x: fr.b[0], y: fr.b[1], xspeed: fr.b[2], yspeed: fr.b[3], xgravity: 0, ygravity: 0 });
  for (const p of fr.p) {
    const now = room.getPlayer(p[3]);
    if (now && now.team === p[2]) room.setPlayerDiscProperties(p[3], { x: p[0], y: p[1], xspeed: p[4], yspeed: p[5] });
  }
  gifFrames.length = idx + 1;
  S.curve = null; S.offsideSet = null; S.foul = null; S.holder = null; S.holdTicks = 0; S.charge = 0;
  alert(`[⏪] VOLTA NO TEMPO! Tudo voltou ${REWIND_SECONDS} segundos.`);
}

// Terremoto: a cada 1/6 de segundo, um tranco aleatório na bola e em cada jogador.
// Com bola parada ou depois de gol, o chão para de tremer (para não bagunçar a cobrança).
const QUAKE_EVERY = 10;
function quakeTick() {
  if (S.tick % QUAKE_EVERY || S.restart || S.afterGoal) return;
  const kick = (v) => (Math.random() * 2 - 1) * v;
  const b = room.getDiscProperties(BALL);
  if (b) room.setDiscProperties(BALL, { xspeed: b.xspeed + kick(CONFIG.quakeBallShake), yspeed: b.yspeed + kick(CONFIG.quakeBallShake) });
  for (const p of room.getPlayerList()) {
    if (p.team === 0) continue;
    const d = room.getPlayerDiscProperties(p.id);
    if (d) room.setPlayerDiscProperties(p.id, { xspeed: d.xspeed + kick(CONFIG.quakePlayerShake), yspeed: d.yspeed + kick(CONFIG.quakePlayerShake) });
  }
}

// Vírus: um jogador começa infectado (🦠). Quem encostar num infectado (de qualquer time) pega também.
// Infectado fica mais lento até o fim do evento, quando todo mundo se cura.
function virusStart() {
  const list = room.getPlayerList().filter((p) => p.team !== 0);
  if (!list.length) { S.events.virus.until = S.tick; return; }
  const first = list[Math.floor(Math.random() * list.length)];
  S.virus = new Set([first.id]);
  showTemp(first.id, "🦠", S.events.virus.until - S.tick);
  alert(`[🦠] VÍRUS! ${first.name} está infectado e fica mais lento. Quem chegar perto dele pega também, nem precisa encostar! (${CONFIG.virusSeconds}s)`);
}
function virusTick() {
  if (!S.virus || S.tick % 6) return;
  if (S.tick % 60 === 0) {                     // reforça o 🦠 de quem está infectado
    for (const id of S.virus) if (!tempAvatar[id] || tempAvatar[id].text !== "🦠") showTemp(id, "🦠", S.events.virus.until - S.tick);
  }
  const players = room.getPlayerList().filter((p) => p.team !== 0)
    .map((p) => ({ p, d: room.getPlayerDiscProperties(p.id) })).filter((x) => x.d);
  const sick = players.filter((x) => S.virus.has(x.p.id));
  for (const x of players) {
    if (S.virus.has(x.p.id)) continue;
    if (!sick.some((y) => Math.hypot(y.d.x - x.d.x, y.d.y - x.d.y) - y.d.radius - x.d.radius < CONFIG.virusRange)) continue;
    S.virus.add(x.p.id);
    showTemp(x.p.id, "🦠", S.events.virus.until - S.tick);
    info(`[🦠] ${x.p.name} foi infectado!`);
  }
}
const isInfected = (id) => !!(S.virus && S.virus.has(id) && matchEventActive("virus"));
function virusEnd() {
  const n = S.virus ? S.virus.size : 0;
  if (S.virus) for (const id of S.virus) if (tempAvatar[id] && tempAvatar[id].text === "🦠") tempAvatar[id].until = 0;
  S.virus = null;
  info(`[💉] O vírus foi controlado! ${n} jogador${n === 1 ? " pegou" : "es pegaram"}. Todo mundo curado.`);
}

// ---------- Caos absoluto e eventos lendários ----------
// Caos absoluto (raríssimo): 3 eventos sorteados ao mesmo tempo. No máximo um de clima e um de juiz.
// Chuva e neve NÃO entram no caos: elas usam 138 discos e só acontecem sozinhas (ver REGRA DOS DISCOS DA CHUVA).
const CHAOS_POOL = ["superStamina", "dog", "ufo", "star", "hotPotato", "strictRef", "letPlay", "noPower", "quake", "virus"];
function chaosStart() {
  const weather = ["rain", "snow"], referee = ["strictRef", "letPlay"];   // (weather: por garantia, se alguém pôr no CHAOS_POOL)
  const pool = CHAOS_POOL.filter((n) => n !== "chaos" && MATCH_EVENTS.some((e) => e.name === n));
  const picked = [];
  while (picked.length < 3 && pool.length) {
    const n = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    if (weather.includes(n)) continue;   // chuva/neve só sozinhas
    if (referee.includes(n) && picked.some((x) => referee.includes(x))) continue;
    picked.push(n);
  }
  const evs = picked.map((n) => MATCH_EVENTS.find((e) => e.name === n));
  alert(`[🌀] CAOS ABSOLUTO!!! Três eventos ao mesmo tempo: ${evs.map((e) => e.label).join(", ")}!`);
  for (const ev of evs) startMatchEvent(ev, true);
}

// 💀 Fim do mundo: quatro paredes escuras fecham o campo até ele ficar minúsculo, seguram um pouco e voltam.
// As paredes são discos enormes (FX.walls) que andam sozinhos; elas empurram jogadores e bola.
const WORLD = { R: 4000, startX: FIELD.x + 260, startY: FIELD.y + 260, minX: 320, minY: 220 };
function worldPlace(ex, ey, vx, vy) {
  const R = WORLD.R, [l, r, t, b] = FX.walls;
  room.setDiscProperties(l, { x: -(ex + R), y: 0, xspeed: vx, yspeed: 0 });
  room.setDiscProperties(r, { x: ex + R, y: 0, xspeed: -vx, yspeed: 0 });
  room.setDiscProperties(t, { x: 0, y: -(ey + R), xspeed: 0, yspeed: vy });
  room.setDiscProperties(b, { x: 0, y: ey + R, xspeed: 0, yspeed: -vy });
}
function worldStart() {
  const T = CONFIG.worldShrinkSeconds * 60;
  S.world = { phase: "shrink", at: S.tick + T };
  worldPlace(WORLD.startX, WORLD.startY, (WORLD.startX - WORLD.minX) / T, (WORLD.startY - WORLD.minY) / T);
  alert("[💀] EVENTO LENDÁRIO: FIM DO MUNDO! O campo está encolhendo...");
}
function worldTick() {
  const w = S.world;
  if (!w || S.tick < w.at) return;
  if (w.phase === "shrink") {                 // chegou no mínimo: segura
    w.phase = "hold"; w.at = S.tick + CONFIG.worldHoldSeconds * 60;
    worldPlace(WORLD.minX, WORLD.minY, 0, 0);
    alert("[💀] O mundo está por um fio...");
  } else if (w.phase === "hold") {            // volta ao normal (mais rápido)
    const T = CONFIG.worldReturnSeconds * 60;
    w.phase = "return"; w.at = S.tick + T;
    worldPlace(WORLD.minX, WORLD.minY, -(WORLD.startX - WORLD.minX) / T, -(WORLD.startY - WORLD.minY) / T);
  } else {
    S.events.worldEnd.until = S.tick;
  }
}
function worldEnd() {
  for (const d of FX.walls) room.setDiscProperties(d, { x: 9999, y: 9999, xspeed: 0, yspeed: 0 });
  S.world = null;
  info("[🌍] O mundo voltou ao normal. Ufa!");
}

// 🌌 Universo paralelo: todo mundo troca de time, e cada um vai para a posição espelhada no outro lado
// do campo (a bola também). O placar geral continua certo: cada time leva os seus gols junto.
function parallelReady() { return !S.restart && !S.afterGoal; }
function parallelStart() {
  const ball = room.getDiscProperties(BALL);
  const spots = [];
  for (const p of room.getPlayerList()) {
    if (p.team === 0) continue;
    const d = room.getPlayerDiscProperties(p.id);
    if (d) spots.push({ id: p.id, x: -d.x, y: d.y, vx: -d.xspeed, vy: d.yspeed });
  }
  M.flip = !M.flip;                            // os times A/B agora estão com a outra cor
  swapTeams();
  for (const sp of spots) room.setPlayerDiscProperties(sp.id, { x: sp.x, y: sp.y, xspeed: sp.vx, yspeed: sp.vy });
  if (ball) room.setDiscProperties(BALL, { x: -ball.x, y: ball.y, xspeed: -ball.xspeed, yspeed: ball.yspeed });
  S.touches = []; S.offsideSet = null; S.curve = null; S.holder = null; S.charge = 0;
  const t = totalScore();
  alert(`[🌌] EVENTO LENDÁRIO: UNIVERSO PARALELO! Todos trocaram de time, de posição e de lado do campo! ` +
    `Placar geral: Red ${t.red} x ${t.blue} Blue`);
}

// 🧬 Mutação genética: cada jogador ganha um efeito aleatório diferente por um tempo
const MUTATIONS = {
  giant: { icon: "🦍", name: "gigante" },
  tiny: { icon: "🐜", name: "nanico" },
  turbo: { icon: "🚀", name: "turbo" },
  snail: { icon: "🐌", name: "lesma" },
};
const PLAYER_RADIUS = 15;
function mutationStart() {
  S.mutation = {};
  const kinds = Object.keys(MUTATIONS), ticks = CONFIG.mutationSeconds * 60;
  for (const p of room.getPlayerList()) {
    if (p.team === 0) continue;
    const k = kinds[Math.floor(Math.random() * kinds.length)];
    S.mutation[p.id] = k;
    if (k === "giant") room.setPlayerDiscProperties(p.id, { radius: 24 });
    if (k === "tiny") room.setPlayerDiscProperties(p.id, { radius: 9 });
    showTemp(p.id, MUTATIONS[k].icon, ticks);
  }
  alert(`[🧬] EVENTO LENDÁRIO: MUTAÇÃO GENÉTICA! Cada jogador virou uma coisa diferente por ${CONFIG.mutationSeconds}s: ` +
    `🦍 gigante, 🐜 nanico, 🚀 turbo, 🐌 lesma.`);
}
const mutationOf = (id) => (S.mutation && matchEventActive("mutation") ? S.mutation[id] : null);
function mutationEnd() {
  for (const id of Object.keys(S.mutation || {})) {
    const k = S.mutation[id];
    if ((k === "giant" || k === "tiny") && room.getPlayer(+id)) room.setPlayerDiscProperties(+id, { radius: PLAYER_RADIUS });
    if (tempAvatar[id] && tempAvatar[id].text === MUTATIONS[k].icon) tempAvatar[id].until = 0;
  }
  S.mutation = null;
  info("[🧬] A mutação passou. Todo mundo voltou ao normal.");
}

// 👹 Boss fight: um chefão gigante aparece no centro, anda atrás da bola e gira uma espada.
// Quem encostar na espada MORRE: vai para o spec e só volta na próxima partida.
// Os dois times acertam o chefão com a bola (e com as bolas extras, que também carregam power). Cada bolada tira 1 de vida;
// com power, mais (até 1 + bossPowerDamage). Se ele cair, o time que tirou mais vida ganha o prêmio:
// os mortos dele ressuscitam e a BOLA DE OURO (todo chute do time sai com power cheio por bossGoldSeconds).
const BOSS_SYNC = 10;                             // olhos e mira: a cada 10 frames
const SWORD_SYNC = 15;                            // a espada é reposicionada a cada 15 frames (26 discos)
function bossSwordAt(bx, by, angle) {             // posição de cada disco da espada
  const c = Math.cos(angle), s = Math.sin(angle);
  return BOSS_SWORD.pts.map((p) => ({ x: bx + c * p.u - s * p.v, y: by + s * p.u + c * p.v }));
}
function bossStart() {
  const balls = FX.balls.slice(0, clamp(Math.round(CONFIG.bossBalls), 0, FX.balls.length));
  S.boss = { hp: CONFIG.bossHp, dmg: { A: 0, B: 0 }, lastHit: {}, moveAt: 0, angle: 0, vx: 0, vy: 0,
    armedAt: S.tick + CONFIG.bossSwordGraceSeconds * 60, balls: balls.map((d) => ({ d, toucher: null, out: 0, speed: 0, holder: null, holdTicks: 0, charge: 0, shown: 0, power: 0 })),
    kills: 0, spin: Math.random() < 0.5 ? 1 : -1,
    hitFrom: S.tick + 60 };   // no 1º segundo não conta dano (a bola que estava no meio é empurrada para fora pelo chefão)
  room.setDiscProperties(FX.boss, { x: 0, y: 0, xspeed: 0, yspeed: 0 });
  const ball = room.getDiscProperties(BALL) || { x: 1, y: 0 };
  S.boss.aimX = ball.x; S.boss.aimY = ball.y;     // os olhos começam olhando para a bola
  S.boss.angle = S.boss.angle0 = Math.atan2(ball.y, ball.x);
  S.boss.t0 = S.tick;
  clearRainDrops();                              // a espada usa os discos dos flocos: some com a chuva/neve que ainda caía
  FX.sword.forEach((disc, i) => { const p = BOSS_SWORD.pts[i]; if (p.r) room.setDiscProperties(disc, { radius: p.r, color: p.color }); });
  FX.eyes.forEach((e) => {
    room.setDiscProperties(e.white, { radius: BOSS_EYE_R, color: 0xFFFFFF });
    room.setDiscProperties(e.pupil, { radius: BOSS_PUPIL_R, color: 0x000000 });
  });
  bossSyncSword(0, 0);
  bossSyncEyes(0, 0, true);
  bossSyncFace(0, 0, true);
  bossSyncBar(0, 0, true);
  for (const bb of S.boss.balls) bossDropBall(bb, { x: 0, y: 0 });   // o chefão nasce no centro (o comando ainda não chegou)
  alert(`[👹] EVENTO LENDÁRIO: BOSS FIGHT! Um chefão com ESPADA apareceu no meio do campo! Quem encostar na espada MORRE ` +
    `(só volta na próxima partida). Acertem ele com a bola e com as ${balls.length} bolas extras (também carregam power): ${CONFIG.bossHp} de vida ` +
    `em ${CONFIG.bossSeconds}s, e bolada com power tira mais. O time que tirar mais vida ressuscita os seus mortos e ganha a 🟡 BOLA DE OURO!`);
}
// Bola extra num lugar sorteado do campo, longe do chefão
function bossDropBall(bb, center) {
  const d = center || room.getDiscProperties(FX.boss) || { x: 0, y: 0 };
  let x = 0, y = 0;
  for (let k = 0; k < 20; k++) {
    x = (Math.random() * 2 - 1) * (FIELD.x - 300); y = (Math.random() * 2 - 1) * (FIELD.y - 200);
    if (Math.hypot(x - d.x, y - d.y) > BOSS_R + 300) break;
  }
  const cf = room.CollisionFlags;   // valores do Haxball: all 63, ball 1, kick 64
  room.setDiscProperties(bb.d, { x, y, xspeed: 0, yspeed: 0, cMask: cf.all ?? 63, cGroup: (cf.ball ?? 1) | (cf.kick ?? 64),
    invMass: BALL_INVMASS, color: COLOR_WHITE });
  bb.toucher = null; bb.out = 0; bb.holder = null; bb.holdTicks = 0; bb.charge = 0; bb.shown = 0; bb.power = 0;
}
// A espada gira sem parar (bossSwordSpinDegrees por segundo, para um lado sorteado). O ângulo vem do tempo
// (bs.angle0 + giro * frames desde bs.t0), então dá para reposicionar a qualquer hora sem mudar a velocidade do giro.
// Coloca a espada no ângulo de agora e manda cada disco andar em linha reta até onde deve estar daqui a SWORD_SYNC
// frames. Chamada a cada SWORD_SYNC frames e na hora em que o chefão muda de velocidade.
function bossSyncSword(bx, by) {
  const bs = S.boss;
  const rate = bs.spin * (CONFIG.bossSwordSpinDegrees * Math.PI / 180) / 60;
  const a0 = bs.angle0 + rate * (S.tick - bs.t0);
  const now = bossSwordAt(bx, by, a0);
  const next = bossSwordAt(bx + bs.vx * SWORD_SYNC, by + bs.vy * SWORD_SYNC, a0 + rate * SWORD_SYNC);
  FX.sword.forEach((disc, i) => room.setDiscProperties(disc, {
    x: now[i].x, y: now[i].y, xspeed: (next[i].x - now[i].x) / SWORD_SYNC, yspeed: (next[i].y - now[i].y) / SWORD_SYNC,
  }));
  bs.angle = a0;
  bs.swordNext = S.tick + SWORD_SYNC;
}
// Olhos do chefão: andam junto com ele e as pupilas olham para a bola (bs.aimX/aimY).
// Só manda comando quando o chefão muda de velocidade ou a pupila precisa mudar de lugar.
function bossSyncEyes(bx, by, force) {
  const bs = S.boss;
  const sig = `${bs.vx.toFixed(3)}|${bs.vy.toFixed(3)}`, moved = force || sig !== bs.eyeSig;
  bs.look = bs.look || [];
  FX.eyes.forEach((e, i) => {
    const ex = bx + BOSS_EYES[i].dx, ey = by + BOSS_EYES[i].dy;
    const dx = bs.aimX - ex, dy = bs.aimY - ey, len = Math.hypot(dx, dy) || 1;
    const k = Math.min(BOSS_PUPIL_MOVE, len) / len;
    const lx = Math.round(dx * k), ly = Math.round(dy * k), old = bs.look[i];
    if (moved) room.setDiscProperties(e.white, { x: ex, y: ey, xspeed: bs.vx, yspeed: bs.vy });
    if (moved || !old || Math.hypot(old.x - lx, old.y - ly) >= 3) {
      room.setDiscProperties(e.pupil, { x: ex + lx, y: ey + ly, xspeed: bs.vx, yspeed: bs.vy });
      bs.look[i] = { x: lx, y: ly };
    }
  });
  bs.eyeSig = sig;
}
// Humor do chefão, junto com a cor: verde calmo, amarelo irritado, laranja e vermelho furioso
// (e furioso logo depois de levar bolada); sorriso malvado logo depois de matar alguém.
function bossMood(bs) {
  if (S.tick < (bs.evilUntil || 0)) return "evil";
  const tier = bossTier(bs);
  if (S.tick < (bs.angryUntil || 0) || tier <= 1) return "furious";
  return tier === 2 ? "annoyed" : "calm";
}
// Posição (em relação ao centro) de cada disco do rosto: sobrancelha esquerda, direita, boca e nariz
function bossFacePoints(mood) {
  const F = BOSS_FACE, m = F.moods[mood], b = m.brow, pts = [];
  for (const side of [1, -1]) {
    for (let i = 0; i < F.browDiscs; i++) {
      const t = i / (F.browDiscs - 1);
      pts.push({ x: side * (b.inX + (b.outX - b.inX) * t), y: b.inY + (b.outY - b.inY) * t, r: F.browR });
    }
  }
  for (let i = 0; i < F.mouthDiscs; i++) {
    const x = -F.mouthW + (2 * F.mouthW * i) / (F.mouthDiscs - 1), k = x / F.mouthW;
    pts.push({ x, y: m.mouth.base + m.mouth.curve * (1 - k * k), r: F.mouthR });
  }
  pts.push({ x: F.nose.x, y: F.nose.y, r: F.nose.r, color: F.nose.color });
  return pts;
}
// Rosto: anda junto com o chefão e muda quando o humor muda (só manda comando nessas horas)
function bossSyncFace(bx, by, force) {
  const bs = S.boss, mood = bossMood(bs);
  const sig = `${bs.vx.toFixed(3)}|${bs.vy.toFixed(3)}`;
  if (!force && sig === bs.faceSig && mood === bs.mood) return;
  const changed = mood !== bs.mood;
  bs.faceSig = sig; bs.mood = mood;
  bossFacePoints(mood).forEach((p, i) => {
    const props = { x: bx + p.x, y: by + p.y, xspeed: bs.vx, yspeed: bs.vy };
    if (force) Object.assign(props, { radius: p.r, color: p.color != null ? p.color : 0x000000 });
    room.setDiscProperties(FX.face[i], props);
  });
  if (changed || force) for (const e of FX.eyes) room.setDiscProperties(e.pupil, { radius: BOSS_FACE.moods[mood].pupil });
}
// Barra de vida: anda junto com o chefão. Manda comando quando ele muda de velocidade ou a vida muda.
function bossSyncBar(bx, by, force) {
  const bs = S.boss;
  const sig = `${bs.vx.toFixed(3)}|${bs.vy.toFixed(3)}`;
  if (!force && !bs.barDirty && sig === bs.barSig) return;
  bs.barSig = sig; bs.barDirty = false;
  const pct = clamp(bs.hp / CONFIG.bossHp, 0, 1), W = BOSS_BAR.width, x0 = bx - W / 2;
  const tier = bossTier(bs);                                         // índice em BOSS_BAR.colors
  const v = { xspeed: bs.vx, yspeed: bs.vy };
  FX.bar.forEach((row, r) => {
    const y = by + BOSS_BAR.dy + r * BOSS_BAR.rowGap;
    room.setDiscProperties(row.L, { x: x0, y, ...v });
    room.setDiscProperties(row.B, { x: x0 + W, y, ...v });
    row.tips.forEach((d, t) => room.setDiscProperties(d, { x: t === tier ? x0 + W * pct : x0, y, ...v }));
  });
}
// Cor do chefão = cor da barra de vida, um pouco mais clara (o rosto continua aparecendo):
// verde (mais de 75%), amarelo (até 75%), laranja (até 50%) e vermelho (até 25%: fúria).
const BOSS_BODY_COLORS = [0xFF7A70, 0xFFB45C, 0xFFE066, 0x8EE09A];   // vermelho, laranja, amarelo, verde
function bossTier(bs) {
  const pct = clamp(bs.hp / CONFIG.bossHp, 0, 1);
  return pct > 0.75 ? 3 : pct > 0.5 ? 2 : pct > 0.25 ? 1 : 0;      // mesmo índice de BOSS_BAR.colors
}
// Distância de um ponto até o segmento a-b
function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / l2, 0, 1);
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}
function bossKill(p) {
  M.dead.add(cardKey(p));
  M.deadInfo[cardKey(p)] = { group: groupOf(p.team), name: p.name };
  S.boss.kills++;
  S.boss.evilUntil = S.tick + 120;               // sorriso malvado por 2 s
  room.setPlayerTeam(p.id, 0);
  alert(`[⚔️] ${p.name} foi PARTIDO AO MEIO pela espada do chefão! 💀 Está morto e só volta na próxima partida.`);
}
function bossHit(bs, key, toucher, damage) {
  bs.lastHit[key] = S.tick;
  const g = toucher ? groupOf(toucher.team) : null;
  const dmg = Math.min(damage, bs.hp);
  bs.hp -= dmg;
  bs.barDirty = true;
  bs.angryUntil = S.tick + 90;                   // levou bolada: fica furioso por 1,5 s
  if (g) bs.dmg[g] += dmg;
  const who = toucher ? toucher.name : "Alguém";
  if (bs.hp > 0) {
    if (damage > 1) info(`[💥] ${who} acertou o chefão COM POWER: -${dmg}! ❤️ ${bs.hp}/${CONFIG.bossHp}`);
    else if (bs.hp % 5 === 0 || bs.hp <= 3) info(`[👹] ${who} acertou o chefão! ❤️ ${bs.hp}/${CONFIG.bossHp}`);
    return;
  }
  // Derrotado: prêmio para o time que tirou mais vida
  const hr = bs.dmg[groupOf(RED)], hb = bs.dmg[groupOf(BLUE)];
  bs.defeated = true;
  if (hr === hb) {
    const back = bossRevive(null);
    alert(`[👹] O CHEFÃO FOI DERROTADO por ${who}! Empate no dano (Red ${hr} x ${hb} Blue): ninguém ganha a bola de ouro.` +
      (back.length ? ` Os mortos dos dois times ressuscitaram: ${back.join(", ")}.` : ""));
  } else {
    const win = hr > hb ? RED : BLUE;
    const back = bossRevive(groupOf(win));
    alert(`[👹] O CHEFÃO FOI DERROTADO por ${who}! O ${TEAM_NAME[win]} ${TEAM_ICON[win]} tirou mais vida (Red ${hr} x ${hb} Blue) ` +
      `e ganha o prêmio: ${back.length ? `os mortos ressuscitaram (${back.join(", ")}) e ` : ""}` +
      `a 🟡 BOLA DE OURO: por ${CONFIG.bossGoldSeconds}s, todo chute do ${TEAM_NAME[win]} sai com power cheio!`);
    S.goldGroup = groupOf(win);
    startMatchEvent(MATCH_EVENTS.find((e) => e.name === "goldBall"), true);
  }
  bs.defeated = true;
  S.events.boss.until = S.tick;
}
// Ressuscita os mortos pela espada de um time (null = dos dois). Devolve os nomes de quem voltou.
function bossRevive(group) {
  const back = [];
  for (const key of [...M.dead]) {
    const info = M.deadInfo[key];
    if (!info || (group && info.group !== group)) continue;
    M.dead.delete(key);
    delete M.deadInfo[key];
    const p = room.getPlayerList().find((q) => cardKey(q) === key);
    const color = colorOfGroup(info.group);
    if (!p || p.team !== 0 || afk.has(p.id) || teamPlayers(color).length >= CONFIG.playersPerTeam) continue;
    room.setPlayerTeam(p.id, color);
    const x = -ATTACK_DIR[color] * (300 + Math.random() * 900), y = (Math.random() * 2 - 1) * (FIELD.y - 200);
    room.setPlayerDiscProperties(p.id, { x, y, xspeed: 0, yspeed: 0 });
    back.push(p.name);
  }
  return back;
}

// Quem o chefão persegue: o jogador de linha mais perto (goleiro só se não tiver mais ninguém)
function bossTarget(d) {
  let best = null, bestGk = null;
  for (const p of room.getPlayerList()) {
    if (p.team === 0) continue;
    const pd = room.getPlayerDiscProperties(p.id);
    if (!pd) continue;
    const c = { id: p.id, x: pd.x, y: pd.y, dist: Math.hypot(pd.x - d.x, pd.y - d.y) };
    if (gk[p.team] === p.id) { if (!bestGk || c.dist < bestGk.dist) bestGk = c; }
    else if (!best || c.dist < best.dist) best = c;
  }
  return best || bestGk;
}
// Power das bolas extras: igual ao da bola do jogo. Quem fica com ela sem disputa carrega
// (branca > verde > amarela > vermelha) e ela fica mais leve, então o chute sai mais forte.
// O chute é percebido pelo pulo de velocidade com alguém colado nela; a força fica guardada para o dano no chefão.
function bossBallPower(bb, closest, contested, accel) {
  const on = CONFIG.powershot && !matchEventActive("noPower");
  if (bb.charge > 0.005 && accel > 2 && bb.holder != null) {   // chutou (no frame do chute a bola já saiu do pé)
    bb.power = bb.charge;
    bb.holder = null; bb.holdTicks = 0; bb.charge = 0;
  } else if (on && closest && !contested) {
    if (bb.holder === closest.id) bb.holdTicks++;
    else { bb.holder = closest.id; bb.holdTicks = 0; bb.charge = 0; }
    const target = Math.min(3, Math.floor(bb.holdTicks / LEVEL_TICKS)) / 3;
    if (bb.charge < target) bb.charge = Math.min(target, bb.charge + CHARGE_STEP);
  } else {
    bb.holder = null; bb.holdTicks = 0; bb.charge = 0;
    if (accel < -0.3 && bb.speed < 1) bb.power = 0;   // parou: perde a força do chute
  }
  // Só manda comando quando a carga muda um pouco (5%) ou volta a zero
  const shown = bb.charge === 0 ? 0 : Math.max(0.05, Math.round(bb.charge * 20) / 20);
  if (shown !== bb.shown) {
    bb.shown = shown;
    room.setDiscProperties(bb.d, { invMass: BALL_INVMASS + (kickMass(BALL_MAX_INVMASS) - BALL_INVMASS) * shown, color: powerColor(shown) });
  }
}
function bossTick() {
  const bs = S.boss;
  if (!bs) return;
  const d = room.getDiscProperties(FX.boss), b = room.getDiscProperties(BALL);
  if (!d || !b) return;
  const stopped = S.restart || S.afterGoal;
  if (S.tick >= bs.moveAt) {                    // anda devagar atrás do jogador mais perto (parado na bola parada)
    bs.moveAt = S.tick + 30;
    const t = bossTarget(d);
    bs.targetId = t ? t.id : null;
    const dx = (t ? t.x : b.x) - d.x, dy = (t ? t.y : b.y) - d.y, len = Math.hypot(dx, dy) || 1;
    const rage = bossTier(bs) === 0;                // vermelho: fúria, mais rápido
    if (rage && !bs.raged) {
      bs.raged = true;
      alert(`[😡] O CHEFÃO ENTROU EM FÚRIA! Ficou vermelho de raiva e está ${CONFIG.bossRageSpeed}x mais rápido! Corram!`);
    }
    const v = stopped ? 0 : CONFIG.bossSpeed * (rage ? CONFIG.bossRageSpeed : 1);
    const nvx = (dx / len) * v, nvy = (dy / len) * v;
    // Só muda de direção quando ela muda de verdade (uns 10 graus): cada mudança reposiciona espada, olhos,
    // rosto e barra (mais de 50 comandos), então mudar a cada meio segundo pesaria na sala.
    if (Math.hypot(nvx - bs.vx, nvy - bs.vy) > 0.15 || (v === 0) !== (bs.vx === 0 && bs.vy === 0)) {
      bs.vx = nvx; bs.vy = nvy;
      room.setDiscProperties(FX.boss, { xspeed: bs.vx, yspeed: bs.vy });
      bossSyncSword(d.x, d.y);                  // tudo acompanha a nova velocidade na hora
      bossSyncEyes(d.x, d.y, false);
      bossSyncFace(d.x, d.y, false);
      bossSyncBar(d.x, d.y, false);
    }
  }
  if (S.tick >= bs.swordNext) bossSyncSword(d.x, d.y);
  if (bs.barDirty) bossSyncBar(d.x, d.y, true);   // a vida mudou: a barra encolhe na hora
  if (S.tick % BOSS_SYNC === 0) {
    const t = bs.targetId != null && room.getPlayerDiscProperties(bs.targetId);   // os olhos olham para quem ele persegue
    bs.aimX = t ? t.x : b.x; bs.aimY = t ? t.y : b.y;
    bossSyncEyes(d.x, d.y, false);
    bossSyncFace(d.x, d.y, false);
    bossSyncBar(d.x, d.y, false);
    // Cor da vida (só manda comando quando muda de faixa)
    const color = BOSS_BODY_COLORS[bossTier(bs)];
    if (color !== bs.color) { bs.color = color; room.setDiscProperties(FX.boss, { color }); }
  }
  // Espada: quem encostar na lâmina morre
  if (S.tick >= bs.armedAt && !stopped) {   // todo frame: a espada girando anda rápido na ponta
    const tip = room.getDiscProperties(FX.sword[BOSS_SWORD.tip]);
    if (tip && Math.hypot(tip.x - d.x, tip.y - d.y) < BOSS_SWORD.reach + 80) {
      for (const p of room.getPlayerList()) {
        if (p.team === 0 || (!CONFIG.bossKillsGk && gk[p.team] === p.id)) continue;
        const pd = room.getPlayerDiscProperties(p.id);
        if (!pd) continue;
        // a lâmina começa na borda do chefão (dentro dele não tem como encostar)
        if (segDist(pd.x, pd.y, d.x, d.y, tip.x, tip.y) <= pd.radius + BOSS_SWORD.halfWidth && Math.hypot(pd.x - d.x, pd.y - d.y) > d.radius) bossKill(p);
      }
    }
  }
  // Bolas extras: guarda quem encostou por último; se saírem do campo, reaparecem
  for (const bb of bs.balls) {
    const e = room.getDiscProperties(bb.d);
    if (!e) continue;
    let closest = null, closestDist = Infinity, contested = false;
    for (const p of room.getPlayerList()) {
      if (p.team === 0) continue;
      const pd = room.getPlayerDiscProperties(p.id);
      if (!pd) continue;
      const dist = Math.hypot(pd.x - e.x, pd.y - e.y) - pd.radius - e.radius;
      if (dist <= 3) bb.toucher = { id: p.id, name: p.name, team: p.team };
      if (dist < 10) {
        if (closest && closest.team !== p.team) contested = true;
        if (dist < closestDist) { closest = p; closestDist = dist; }
      }
    }
    bb.out = Math.abs(e.x) > FIELD.x + 5 || Math.abs(e.y) > FIELD.y + 5 ? bb.out + 1 : 0;
    if (bb.out > 90) bossDropBall(bb, d);
    const speed = Math.hypot(e.xspeed, e.yspeed), was = bb.speed;
    bb.speed = speed;
    bossBallPower(bb, closest, contested, speed - was);
    if (S.tick < bs.hitFrom || S.tick - (bs.lastHit[bb.d] || -999) < 20) continue;
    if (Math.hypot(e.x - d.x, e.y - d.y) - d.radius - e.radius > 2 || Math.max(was, speed) < 2.5) continue;
    bossHit(bs, bb.d, bb.toucher, 1 + Math.round(bb.power * CONFIG.bossPowerDamage));
    bb.power = 0;
    if (bs.defeated) return;
  }
  // Bola do jogo (com power tira mais)
  if (stopped || S.tick < bs.hitFrom || S.tick - (bs.lastHit.main || -999) < 20) return;
  if (Math.hypot(b.x - d.x, b.y - d.y) - d.radius - b.radius > 2) return;
  if (Math.max(S.prevBallSpeed || 0, Math.hypot(b.xspeed, b.yspeed)) < 2.5) return;   // bola parada encostando não conta
  const last = S.touches[0];
  bossHit(bs, "main", last || null, 1 + Math.round((S.ballPower || 0) * CONFIG.bossPowerDamage));
  S.ballPower = 0;
}
function bossEnd() {
  room.setDiscProperties(FX.boss, { x: 9999, y: 9999, xspeed: 0, yspeed: 0, color: 0x8EE09A });
  const flakes = FX.sword.concat(FX.face, ...FX.eyes.map((e) => [e.white, e.pupil]), ...FX.bar.map((row) => [row.L, row.B, ...row.tips]));
  for (const disc of flakes) room.setDiscProperties(disc, { x: 9999, y: 9999, xspeed: 0, yspeed: 0, radius: 0, color: -1 });   // devolve os flocos
  for (const disc of FX.balls) room.setDiscProperties(disc, { x: 9999, y: 9999, xspeed: 0, yspeed: 0, cMask: 0, cGroup: 0, invMass: BALL_INVMASS, color: COLOR_WHITE });
  if (S.boss && !S.boss.defeated) info("[👹] O chefão fugiu! Ninguém conseguiu derrubar ele.");
  if (S.boss && S.boss.kills) info(`[⚔️] A espada do chefão fez ${S.boss.kills} vítima(s).`);
  S.boss = null;
}

// Empurrão da torcida: o time que perde por 2 ou mais gols (placar geral) fica mais rápido por 1 minuto
function losingByTwo() {
  const t = totalScore();
  return t.red - t.blue >= 2 ? BLUE : t.blue - t.red >= 2 ? RED : null;
}
function crowdStart() {
  S.crowdTeam = losingByTwo();
  alert(`[📣] EMPURRÃO DA TORCIDA! A torcida canta e o ${TEAM_NAME[S.crowdTeam]} ${TEAM_ICON[S.crowdTeam]} ` +
    `fica mais rápido por ${CONFIG.crowdPushDuration}s!`);
}

// ---------- Votação da torcida (no intervalo) ----------
// O bot sorteia 3 eventos; cada um vota com !votar 1, 2 ou 3; o mais votado acontece no 2º tempo.
const VOTE_POOL = ["rain", "snow", "superStamina", "dog", "ufo", "star", "hotPotato", "rewind", "strictRef", "letPlay", "noPower", "quake", "virus"];
function openVote() {
  const pool = VOTE_POOL.filter((n) => MATCH_EVENTS.some((e) => e.name === n));
  const options = [];
  while (options.length < 3 && pool.length) options.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  M.vote = { options, votes: {}, open: true };
  const label = (n) => MATCH_EVENTS.find((e) => e.name === n).label;
  alert(`[🗳️] VOTAÇÃO DA TORCIDA! Qual evento vai acontecer no 2º tempo? ` +
    options.map((n, i) => `${i + 1}) ${label(n)}`).join("  ") + `  — digite !votar 1, 2 ou 3 (${CONFIG.voteSeconds}s)`);
  setTimeout(closeVote, CONFIG.voteSeconds * 1000);
}
function closeVote() {
  const v = M.vote;
  if (!v || !v.open) return;
  v.open = false;
  const count = v.options.map(() => 0);
  for (const i of Object.values(v.votes)) count[i]++;
  const best = Math.max(...count);
  const tied = v.options.filter((_, i) => count[i] === best);
  const winner = tied[Math.floor(Math.random() * tied.length)];
  const ev = MATCH_EVENTS.find((e) => e.name === winner);
  alert(`[🗳️] A torcida escolheu: ${ev.label}! (${count.map((c, i) => `${i + 1}) ${c}`).join("  ")}) Vai acontecer no 2º tempo.`);
  M.votedEvent = winner;
  if (M.half === 2 && !S.ended) scheduleVotedEvent();
}
// Coloca o evento votado num momento sorteado do 2º tempo (tira outro igual que já estivesse sorteado)
function scheduleVotedEvent() {
  if (!M.votedEvent) return;
  const name = M.votedEvent;
  M.votedEvent = null;
  const first = Math.max(S.tick + 30 * 60, 60 * 60), last = Math.max(first + 60, (CONFIG.matchMinutes - 1) * 60 * 60);
  S.eventSchedule = S.eventSchedule.filter((e) => e.name !== name);
  S.eventSchedule.push({ name, at: Math.floor(first + Math.random() * (last - first)) });
  S.eventSchedule.sort((a, b) => a.at - b.at);
}

// ---------- Animação da chuva ----------
// Comprimento e velocidade dos riscos: ver WEATHER (chuva: risco longo e rápido; neve: curto e lento)
const DROP_TOP = -1350, DROP_BOTTOM = 1350;
const DROP_LEFT = -1950, DROP_RIGHT = 1950;
const GOLDEN = 0.6180339887;             // espalha as alturas iniciais sem formar padrão
let rainDropY = [];                      // posição prevista de cada gota (evita ler 120 discos por frame)

function spawnDrop(i, y) {
  // Distribuição uniforme: o campo é dividido em faixas verticais, uma por gota,
  // e a gota cai num ponto sorteado dentro da sua faixa. Assim não formam aglomerados.
  const w = weather;
  const k = w.drops.indexOf(i);                  // faixa da gota entre as que esse clima usa
  const slot = (DROP_RIGHT - DROP_LEFT) / w.drops.length;
  const x = DROP_LEFT + (k + Math.random()) * slot;
  const a = RAIN.first + 2 * i, len = w.len(i);
  room.setDiscProperties(a, { x, y, xspeed: w.vx, yspeed: w.vy });
  room.setDiscProperties(a + 1, { x: x + len * w.vx / w.vy, y: y + len, xspeed: w.vx, yspeed: w.vy });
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
  for (const i of weather.drops) {
    const phase = (i * GOLDEN) % 1;
    spawnDrop(i, DROP_TOP + phase * (DROP_BOTTOM - DROP_TOP));
  }
}
function rainTick() {
  if (!rainDropY.length) return;
  const raining = matchEventActive("rain") || matchEventActive("snow");
  let alive = 0;
  for (let i = 0; i < RAIN_DROPS; i++) {
    if (rainDropY[i] == null) continue;
    rainDropY[i] += weather.vy;
    if (rainDropY[i] > DROP_BOTTOM) {
      // volta lá para cima, mantendo o espaçamento (se a gota for usada pelo clima de agora)
      if (raining && weather.drops.includes(i)) spawnDrop(i, rainDropY[i] - (DROP_BOTTOM - DROP_TOP));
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
  return !!S.events[name];
}
const anyMatchEvent = () => Object.keys(S.events).length > 0;

// keep = true: não encerra os eventos que já estão ativos (usado pelo "caos absoluto")
function startMatchEvent(ev, keep) {
  if (!keep) endAllEvents();
  else if (S.events[ev.name]) endMatchEvent(ev.name);
  S.events[ev.name] = { until: S.tick + ev.duration() * 60 };
  ev.start();
}

function endMatchEvent(name) {
  if (!S.events[name]) return;
  delete S.events[name];
  const ev = MATCH_EVENTS.find((e) => e.name === name);
  if (ev) ev.end();
}
function endAllEvents() {
  for (const name of Object.keys(S.events)) endMatchEvent(name);
}

// No início da partida: sorteia quais eventos vão acontecer e quando
function scheduleMatchEvents() {
  S.eventSchedule = [];
  if (!CONFIG.randomEvents) return;
  const first = 60 * 60, last = Math.max(first, (CONFIG.matchMinutes - 1) * 60 * 60);
  for (const ev of MATCH_EVENTS) {
    if (Math.random() < ev.chance() / CONFIG.halves) {   // chance é por partida: dividida entre os tempos
      S.eventSchedule.push({ name: ev.name, at: Math.floor(first + Math.random() * (last - first)) });
    }
  }
  S.eventSchedule.sort((a, b) => a.at - b.at);
}

function matchEventTick() {
  for (const name of Object.keys(S.events)) {
    const cur = MATCH_EVENTS.find((e) => e.name === name);
    if (cur && cur.tick && S.events[name]) cur.tick();
    if (S.events[name] && S.tick >= S.events[name].until) endMatchEvent(name);
  }
  if (!CONFIG.randomEvents || anyMatchEvent() || !S.eventSchedule.length) return;
  if (S.tick < S.eventSchedule[0].at) return;
  const next = S.eventSchedule.shift();            // se outro evento estava ativo, este esperou ele acabar
  const ev = MATCH_EVENTS.find((e) => e.name === next.name);
  if (!ev) return;
  if (ev.ready && !ev.ready()) {                   // ainda não dá (ex.: ninguém perdendo por 2): tenta de novo em 10 s
    next.at = S.tick + 600;
    S.eventSchedule.push(next);
    S.eventSchedule.sort((a, b) => a.at - b.at);
    return;
  }
  startMatchEvent(ev);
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
//   - falta de carrinho que o juiz não viu (o jogo segue e o VAR marca a falta e o cartão);
// (O VAR não revisa impedimento.)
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
  if (!CONFIG.var || !CONFIG.randomEvents || Math.random() >= CONFIG.varChancePerMatch / CONFIG.halves) return;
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
  if (matchEventActive("letPlay")) { S.foul = null; return; }     // juiz deixa o jogo correr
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
  if (!f.warned && held >= foulSecondsNow() * 30) { f.warned = true; showTemp(fouler.id, "⚠️", 150); }
  if (held >= foulSecondsNow() * 60) {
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

// ===================== CARRINHO E CARTÕES =====================
// Carrinho: apertar o X correndo, perto (até CONFIG.tackleRange) de um adversário que está com a bola,
// sem estar encostado na bola. O jogador desliza rápido na direção da bola por meio segundo e depois
// demora um pouco para levantar (fica lento). Goleiro não dá carrinho.
//   - pegou a bola antes de acertar alguém: desarme limpo, o jogo segue;
//   - acertou quem estava com a bola:
//       * era o último defensor e o atacante estava no campo de ataque: VERMELHO direto;
//       * senão (disputa de bola): CONFIG.tackleWarnings avisos; depois amarelo; o próximo é o 2º amarelo;
//   - acertou um adversário longe da bola (fora da jogada): AMARELO;
//   - é sempre falta (tiro livre, ou pênalti dentro da área). 2 amarelos = expulso.
// O VAR (evento) pode fazer o juiz "não ver" uma falta de carrinho: o jogo segue e, 3 s depois,
// o VAR marca a falta e o cartão no lugar do lance.
// Expulso vai para o spec e não volta para nenhum time até o fim da partida (vale nos 2 tempos e nos pênaltis).
const playerAuth = {};   // id -> auth (o cartão continua valendo se o jogador sair e voltar)
const cardKey = (p) => playerAuth[p.id] || "nick:" + p.name;
function cardsOf(p) {
  const k = cardKey(p);
  return (M.cards[k] = M.cards[k] || { name: p.name, yellow: 0, warnings: 0, red: false });
}
const isSentOff = (p) => !!p && M.sentOff.has(cardKey(p));
const isDead = (p) => !!p && !!M.dead && M.dead.has(cardKey(p));          // morto pela espada do chefão
const outOfMatch = (p) => isSentOff(p) || isDead(p);
const edgeDist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) - a.radius - b.radius;

// O jogador pode dar carrinho agora? (chamado quando ele aperta o X)
function canSlide(p, d, ball) {
  if (!CONFIG.tackles || S.restart || S.afterGoal || S.throwCheck || S.shootout || S.ended || S.pausedBy) return false;
  if (gk[p.team] === p.id || S.slides[p.id] || (S.slideCooldown[p.id] || 0) > S.tick) return false;
  const toBall = edgeDist(d, ball);
  if (toBall < 4 || toBall > CONFIG.tackleRange) return false;     // encostado na bola = chute normal
  if (Math.hypot(d.xspeed, d.yspeed) < 1) return false;            // precisa estar correndo
  return teamPlayers(other(p.team)).some((o) => {                   // um adversário está com a bola
    const od = room.getPlayerDiscProperties(o.id);
    return od && edgeDist(od, ball) < 12;
  });
}

function startSlide(p, d, ball) {
  const dx = ball.x - d.x, dy = ball.y - d.y, len = Math.hypot(dx, dy) || 1;
  const start = S.tick;
  S.slides[p.id] = {
    until: start + Math.round(CONFIG.tackleSeconds * 60) + 6,      // +6: o comando chega uns frames depois
    recoverUntil: start + Math.round((CONFIG.tackleSeconds + CONFIG.tackleRecoverySeconds) * 60) + 6,
    resolved: false,
  };
  S.slideCooldown[p.id] = start + CONFIG.tackleCooldownSeconds * 60;
  room.setPlayerDiscProperties(p.id, { xspeed: (dx / len) * CONFIG.tackleSpeed, yspeed: (dy / len) * CONFIG.tackleSpeed });
  showTemp(p.id, "🦵", 60);
}

// Levantando do carrinho: fica lento (usado no staminaTick, junto com a chuva e a arrancada)
const slideRecovering = (id) => {
  const sl = S.slides[id];
  return !!sl && S.tick > sl.until - 6 && S.tick <= sl.recoverUntil;
};

// O carrinhador é o último defensor? (nenhum companheiro de linha mais perto do próprio gol que o atacante,
// e o atacante já está no campo de ataque)
function isLastMan(slider, victim, vd) {
  if (vd.x * ATTACK_DIR[victim.team] <= 0) return false;
  const goalX = -ATTACK_DIR[slider.team] * FIELD.x;
  const victimDist = Math.abs(vd.x - goalX);
  return !teamPlayers(slider.team).some((t) => {
    if (t.id === slider.id || t.id === gk[slider.team]) return false;
    const td = room.getPlayerDiscProperties(t.id);
    return td && Math.abs(td.x - goalX) < victimDist;
  });
}

// A cada frame com a bola rolando: o carrinho pegou a bola ou alguém?
function slideTick(ball) {
  for (const key of Object.keys(S.slides)) {
    const sl = S.slides[key], id = +key;
    const p = room.getPlayer(id);
    if (!p || p.team === 0 || S.tick > sl.recoverUntil) { delete S.slides[key]; continue; }
    if (sl.resolved) continue;
    if (S.tick > sl.until) { sl.resolved = true; continue; }
    const d = room.getPlayerDiscProperties(id);
    if (!d) continue;
    if (edgeDist(d, ball) < 3) { sl.resolved = true; continue; }   // pegou a bola primeiro: limpo
    for (const o of teamPlayers(other(p.team))) {
      const od = room.getPlayerDiscProperties(o.id);
      if (!od || edgeDist(d, od) >= 1.5) continue;
      sl.resolved = true;
      const kind = edgeDist(od, ball) >= 25 ? "offBall" : isLastMan(p, o, od) ? "lastMan" : "dispute";
      slideFoul(p, o, kind, { x: od.x, y: od.y });
      return;
    }
  }
}

function slideFoul(slider, victim, kind, at) {
  if (varRoll()) {                // evento VAR: o juiz não viu; o VAR chama depois
    startVar({
      verdict: `[📺] VAR: falta de carrinho de ${slider.name} em ${victim.name} que o juiz não marcou.`,
      fix: () => applySlideFoul(slider, victim, kind, at),
    });
    return;
  }
  applySlideFoul(slider, victim, kind, at);
}

function applySlideFoul(slider, victim, kind, at) {
  const s = room.getPlayer(slider.id) || slider, v = room.getPlayer(victim.id) || victim;
  callFoul(s, v, at);
  if (kind === "lastMan") return giveRed(s, "carrinho como último homem, impedindo uma chance clara de gol");
  if (kind === "offBall") return giveYellow(s, "carrinho fora da jogada");
  const c = cardsOf(s);
  c.warnings++;
  if (c.warnings <= CONFIG.tackleWarnings) {
    info(`[⚠️] Aviso ${c.warnings}/${CONFIG.tackleWarnings} para ${s.name}: carrinho faltoso. Depois dos avisos é amarelo.`);
  } else {
    giveYellow(s, "carrinho faltoso");
  }
}

function giveYellow(p, why) {
  const c = cardsOf(p);
  c.yellow++;
  emit("card", p, "yellow");
  if (c.yellow >= 2) {
    alert(`[🟨🟥] SEGUNDO AMARELO para ${p.name} (${why})! Está expulso.`);
    return sendOff(p);
  }
  alert(`[🟨] CARTÃO AMARELO para ${p.name} (${why}).`);
  showTemp(p.id, "🟨", 300);
}

function giveRed(p, why) {
  emit("card", p, "red");
  alert(`[🟥] CARTÃO VERMELHO para ${p.name} (${why})! Está expulso.`);
  sendOff(p);
}

function sendOff(p) {
  cardsOf(p).red = true;
  M.sentOff.add(cardKey(p));
  const now = room.getPlayer(p.id);
  if (now && now.team !== 0) room.setPlayerTeam(p.id, 0);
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

function setupPenalty(team, takerId, side = ATTACK_DIR[team]) {   // side: lado do gol atacado (+1 direita)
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
//   - Todas as cobranças são no mesmo gol, sorteado no começo. Em campo ficam só o cobrador e o goleiro que defende;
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
  const s = M.stats[p.name] || { g: 0, a: 0, gc: 0 };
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
  endAllEvents();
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
    side: Math.random() < 0.5 ? 1 : -1,        // gol sorteado para todas as cobranças (+1 = direita)
    roster: { [RED]: teamPlayers(RED).map((p) => p.id), [BLUE]: teamPlayers(BLUE).map((p) => p.id) },
  };
  // A bola deixa de ser "score": o Haxball não conta gol (e não reinicia o jogo) durante a disputa
  room.setDiscProperties(BALL, { cGroup: ball.cGroup & ~room.CollisionFlags.score, xspeed: 0, yspeed: 0 });
  const sc = totalScore();
  alert(`[🥅] Fim do tempo normal: Red ${sc.red} x ${sc.blue} Blue. DISPUTA DE PÊNALTIS!`);
  const fila = (t) => order[t].map((o, i) => `${i + 1}. ${o.name}${o.isGk ? " (GK)" : ` ${fmtNota(o.nota)}`}`).join("  ");
  info(`[📋] Fila do Red 🔴 (melhores primeiro): ${fila(RED)}`);
  info(`[📋] Fila do Blue 🔵 (melhores primeiro): ${fila(BLUE)}`);
  info(`[🪙] Moeda: o ${TEAM_NAME[first]} ${TEAM_ICON[first]} começa. Todas as cobranças no gol da ${S.shootout.side > 0 ? "direita" : "esquerda"}.`);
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
  return so.order[team].filter((o) => so.roster[team].includes(o.id) && room.getPlayer(o.id) && !afk.has(o.id) &&
    !outOfMatch(room.getPlayer(o.id)));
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
      if (p && p.team !== t && !afk.has(id) && !outOfMatch(p)) room.setPlayerTeam(id, t);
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
  startRestart("penalty", so.team, so.side * PENALTY_X, 0, { taker: so.taker });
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
  const side = so.side;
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
  // A bola volta a valer gol, mas no meio do campo (a última cobrança pode ter deixado ela dentro do gol)
  room.setDiscProperties(BALL, { x: 0, y: 0, xspeed: 0, yspeed: 0, cGroup: so.ballGroup });
  shootoutRestoreTeams();
  if (winner === "draw") {
    so.winner = null;
    alert(`[🥅] ${CONFIG.shootoutKicks + SHOOTOUT_MAX_EXTRA} cobranças para cada lado e ninguém desempatou. A partida termina empatada.`);
  } else if (winner) alert(`[🏆] ${TEAM_NAME[winner]} ${TEAM_ICON[winner]} VENCE NOS PÊNALTIS! ${so.goals[RED]} x ${so.goals[BLUE]}`);
  endMatch();
}

// ===================== REPLAY E GIF NO DISCORD =====================
// Replay: a sala grava cada partida inteira (os 2 tempos e os pênaltis) e, no fim, manda o arquivo
// .hbr2 para CONFIG.replayWebhook, com o placar. Junto vai o lances.json: os gols (autor, assistência,
// tempo) e os pedidos de !gif. O bot do Discord (pasta bot-discord, na VPS) lê os dois e faz um GIF de
// cada lance a partir da própria rec, com o desenho do HaxBall, e posta no canal de GIFs.
// !gif: só marca o momento (tempo e jogo). O GIF sai quando a partida acaba e a rec chega no Discord.
const GIF_FPS = 12;                                   // posições guardadas por segundo (volta no tempo)
const GIF_EVERY = Math.round(60 / GIF_FPS);           // frames do jogo entre duas posições
let gifFrames = [];   // últimas posições: { b: [x, y, vx, vy], p: [[x, y, team, id, vx, vy], ...] } (volta no tempo)
let gifLastAt = 0;
let replayRecording = false;

// Guarda a posição de todo mundo (chamado a cada frame do jogo; usado pela volta no tempo)
function gifRecordTick(ball) {
  if (S.tick % GIF_EVERY) return;
  const players = [];
  for (const p of room.getPlayerList()) {
    if (p.team === 0) continue;
    const d = room.getPlayerDiscProperties(p.id);
    if (d) players.push([Math.round(d.x), Math.round(d.y), p.team, p.id, d.xspeed, d.yspeed]);
  }
  gifFrames.push({ b: [Math.round(ball.x), Math.round(ball.y), ball.xspeed, ball.yspeed], p: players });
  const max = (REWIND_SECONDS + 1) * GIF_FPS;
  if (gifFrames.length > max) gifFrames.splice(0, gifFrames.length - max);
}

// Manda arquivos para um webhook do Discord. files: [{ name, bytes, type }]; embed: o card bonitinho (opcional)
function postToDiscord(webhook, content, files, embed) {
  const form = new FormData();
  form.append("payload_json", JSON.stringify({
    content, username: CONFIG.roomName.slice(0, 80), allowed_mentions: { parse: [] },
    embeds: embed ? [embed] : [],
    attachments: files.map((f, i) => ({ id: i, filename: f.name })),
  }));
  files.forEach((f, i) => form.append(`files[${i}]`, new Blob([f.bytes], { type: f.type }), f.name));
  return fetch(webhook, { method: "POST", body: form }).then((r) => { if (!r.ok) throw new Error("Discord respondeu " + r.status); });
}

const MAX_DISCORD_FILE = 9.5 * 1024 * 1024;   // limite de arquivo do Discord: 10 MB

// ---------- Fila para o Discord (entradas e chat) ----------
// O Discord deixa cada webhook mandar umas 5 mensagens a cada 2 s (e ~30 por minuto no canal). Então tudo entra numa
// fila por webhook: os cards são juntados (até 10 por mensagem) e mandados no máximo 1 vez por segundo. Se o Discord
// pedir para esperar (erro 429), a sala espera o tempo que ele mandou e tenta de novo. Nada trava o jogo.
const DC = { queue: new Map(), waitUntil: new Map(), sending: new Set() };
function dcEmbed(webhook, embed) {
  if (!webhook) return;
  if (!DC.queue.has(webhook)) DC.queue.set(webhook, []);
  const q = DC.queue.get(webhook);
  if (q.length < 200) q.push(embed);   // Discord fora do ar por muito tempo: não enche a memória
}
const dcSize = (e) => JSON.stringify(e).length;
function dcFlush() {
  const now = Date.now();
  for (const [webhook, q] of DC.queue) {
    if (!q.length || DC.sending.has(webhook) || now < (DC.waitUntil.get(webhook) || 0)) continue;
    const batch = [];
    let size = 0;
    while (q.length && batch.length < 10 && size + dcSize(q[0]) < 5800) { size += dcSize(q[0]); batch.push(q.shift()); }
    if (!batch.length) batch.push(q.shift());
    DC.sending.add(webhook);
    fetch(webhook, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: CONFIG.roomName.slice(0, 80), allowed_mentions: { parse: [] }, embeds: batch }),
    }).then((r) => {
      if (r.status === 429) {
        return r.json().catch(() => ({})).then((j) => {
          DC.waitUntil.set(webhook, Date.now() + Math.ceil(((j && j.retry_after) || 2) * 1000));
          q.unshift(...batch);
        });
      }
      DC.waitUntil.set(webhook, Date.now() + 1000);
      if (!r.ok) console.warn("[x11] Discord recusou o log:", r.status);
    }).catch((e) => {                       // sem internet: tenta de novo daqui a pouco
      DC.waitUntil.set(webhook, Date.now() + 10000);
      q.unshift(...batch);
      console.warn("[x11] Não consegui mandar o log para o Discord:", e.message);
    }).finally(() => DC.sending.delete(webhook));
  }
}
setInterval(dcFlush, 1000);

// Texto do jogador no Discord: sem formatação (*, _, `, ~, |, >) e sem quebra de linha
const dcEsc = (t) => String(t).replace(/[\\*_`~|>#\[\]()-]/g, "\\$&").replace(/\s+/g, " ").slice(0, 400);
const dcTime = () => {
  try { return new Date().toLocaleTimeString("pt-BR", { timeZone: CONFIG.timeZone, hour12: false }); }
  catch (e) { return new Date().toLocaleTimeString("pt-BR", { hour12: false }); }
};
// O Haxball dá o IP do jogador em "conn", em hexadecimal (cada letra do IP vira 2 dígitos)
function connToIp(conn) {
  if (!conn) return "?";
  try { return decodeURIComponent(String(conn).replace(/[0-9a-f]{2}/gi, "%$&")); } catch (e) { return String(conn); }
}

// ---------- Canal de entradas: entrou / saiu / kick / ban ----------
// Nick, ID, auth e IP de cada um. "Também já foi" mostra outros nicks que usaram o mesmo IP ou a mesma auth
// desde que a sala abriu (ajuda a achar quem volta com outro nome).
const seenBy = { ip: new Map(), auth: new Map() };
const joinInfo = {};        // id -> { name, auth, ip, at }
const kickedIds = new Set();
function seenNames(kind, key, name) {
  if (!key || key === "?") return [];
  if (!seenBy[kind].has(key)) seenBy[kind].set(key, new Set());
  const set = seenBy[kind].get(key), others = [...set].filter((n) => n !== name);
  set.add(name);
  return others;
}
function logJoin(p) {
  const ip = connToIp(p.conn), auth = p.auth || "?";
  joinInfo[p.id] = { name: p.name, auth, ip, at: Date.now() };
  if (!CONFIG.joinWebhook) return;
  const alts = [...new Set([...seenNames("ip", ip, p.name), ...seenNames("auth", auth, p.name)])];
  const fields = [
    { name: "Nick", value: dcEsc(p.name) || "-", inline: true },
    { name: "ID", value: String(p.id), inline: true },
    { name: "Jogadores", value: String(room.getPlayerList().length), inline: true },
    { name: "Auth", value: "`" + auth + "`" },
    { name: "IP", value: "||`" + ip + "`||", inline: true },
  ];
  if (alts.length) fields.push({ name: "⚠️ Mesmo IP/auth já entrou como", value: alts.slice(0, 15).map(dcEsc).join(", ") });
  dcEmbed(CONFIG.joinWebhook, { title: "🟢 Entrou", color: 0x34C759, fields, timestamp: new Date().toISOString() });
}
function logLeave(p) {
  const j = joinInfo[p.id] || {};
  delete joinInfo[p.id];
  if (!CONFIG.joinWebhook || kickedIds.delete(p.id)) return;   // kick/ban já mandou o card dele
  const mins = j.at ? Math.round((Date.now() - j.at) / 60000) : null;
  dcEmbed(CONFIG.joinWebhook, {
    title: "⚪ Saiu", color: 0x8E8E93, timestamp: new Date().toISOString(),
    fields: [
      { name: "Nick", value: dcEsc(p.name) || "-", inline: true },
      { name: "Ficou", value: mins == null ? "?" : mins < 1 ? "menos de 1 min" : `${mins} min`, inline: true },
      { name: "Auth", value: "`" + (j.auth || "?") + "`" },
    ],
  });
}
function logKick(p, reason, ban, by) {
  if (!CONFIG.joinWebhook) return;
  const j = joinInfo[p.id] || {};
  kickedIds.add(p.id);
  dcEmbed(CONFIG.joinWebhook, {
    title: ban ? "🔴 Banido" : "🟠 Kickado", color: ban ? 0xFF3B30 : 0xFF9500, timestamp: new Date().toISOString(),
    fields: [
      { name: "Nick", value: dcEsc(p.name) || "-", inline: true },
      { name: "Por", value: by ? dcEsc(by.name) : "a sala", inline: true },
      { name: "Motivo", value: reason ? dcEsc(reason) : "-", inline: true },
      { name: "Auth", value: "`" + (j.auth || "?") + "`" },
      { name: "IP", value: "||`" + (j.ip || "?") + "`||", inline: true },
    ],
  });
}

// ---------- Canal de chat: log em blocos ----------
// Cada linha: hora, time, nick e a mensagem. Chat do time e comandos aparecem marcados. Também entram os
// momentos da partida (começou, gols, fim), para dar para achar as coisas.
let chatLines = [], chatChars = 0, chatSince = 0;
const TEAM_TAG = { 0: "⚪", 1: "🔴", 2: "🔵" };
function chatLog(line) {
  if (!CONFIG.chatWebhook) return;
  if (!chatLines.length) chatSince = Date.now();
  chatLines.push(line);
  chatChars += line.length + 1;
  if (chatChars > 3500) chatFlush();
}
function chatLogPlayer(p, msg, kind) {
  const tag = kind === "team" ? " *(time)*" : "";
  const text = kind === "cmd" ? "`" + String(msg).replace(/`/g, "'").slice(0, 200) + "`" : dcEsc(msg);
  chatLog(`\`${dcTime()}\` ${TEAM_TAG[p.team] || "⚪"} **${dcEsc(p.name)}**${tag}: ${text}`);
}
const chatLogEvent = (text) => chatLog(`\`${dcTime()}\` ➖ *${text}*`);
function chatFlush() {
  if (!chatLines.length) return;
  dcEmbed(CONFIG.chatWebhook, { description: chatLines.join("\n").slice(0, 4000), color: 0x5865F2, timestamp: new Date(chatSince).toISOString() });
  chatLines = []; chatChars = 0;
}
setInterval(chatFlush, Math.max(5, CONFIG.chatLogSeconds) * 1000);

// Fim da partida (ou o admin parou o jogo): manda o replay
function sendReplay(finished) {
  if (!replayRecording) return;
  replayRecording = false;
  const rec = M.rec;
  if (rec) clearTimeout(rec.timer);
  const bytes = room.stopRecording();
  if (!(CONFIG.replayWebhook || rec) || !bytes) return;
  // Partida interrompida (admin parou): só manda se teve gol ou !gif, para os GIFs saírem mesmo assim
  if (!finished && !(M.lances || []).length) return;
  const t = totalScore(), so = S.shootout;
  const day = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "");
  const big = bytes.length > MAX_DISCORD_FILE;
  const pens = so && so.winner ? `\nPênaltis: **${so.goals[RED]} x ${so.goals[BLUE]}**` : "";
  const won = t.red > t.blue || (so && so.winner === RED) ? 0xE56E56 : t.blue > t.red || (so && so.winner === BLUE) ? 0x5689E5 : 0x8E8E93;
  const embed = {
    title: finished ? "🎥 Replay da partida" : "🎥 Replay da partida (interrompida)", color: won, timestamp: new Date().toISOString(),
    description: `🔴 **Red ${t.red} x ${t.blue} Blue** 🔵${pens}`,
    fields: [
      { name: "Gols", value: (M.goalLog || []).slice(0, 20).join("\n") || "sem gols" },
      { name: "Como ver", value: big ? "O replay passou de 10 MB e não coube no Discord." : "Baixe o arquivo e abra em https://www.haxball.com/replay" },
    ],
    footer: { text: CONFIG.roomName.slice(0, 100) },
  };
  chatLogEvent(`${finished ? "Fim da partida" : "Partida interrompida"}: Red ${t.red} x ${t.blue} Blue`);
  if (rec) {                                   // modo pedaços: o último pedaço leva o card; o bot junta e posta o replay
    embed.fields[1].value = "Baixe o arquivo e abra em https://www.haxball.com/replay";
    return sendPiece(rec, bytes, true, embed);
  }
  const lances = lancesJson({ versao: 1 });   // gols e !gif, para o bot fazer os vídeos
  const files = big ? [] : [
    { name: `replay-${day}.hbr2`, bytes, type: "application/octet-stream" },
    { name: "lances.json", bytes: new TextEncoder().encode(lances), type: "application/json" },
  ];
  const send = () => postToDiscord(CONFIG.replayWebhook, "", files, embed);
  send().catch(() => new Promise((ok) => setTimeout(ok, 5000)).then(send))
    .then(() => console.log("[x11] Replay enviado para o Discord."))
    .catch((e) => console.warn("[x11] Não consegui enviar o replay:", e.message));
}

// lances.json: o bot do Discord usa para fazer os vídeos dos gols e os GIFs dos !gif a partir da rec.
// Acentos e emojis vão como \u00ba etc.: o arquivo fica só com ASCII e a prévia do Discord não embaralha o "º"
function lancesJson(extra) {
  return JSON.stringify({ tipo: "lances-x11", gifAntes: CONFIG.gifSeconds, lances: M.lances || [], ...extra })
    .replace(/[\u007f-\uffff]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
}

// ---------- Pedaços da gravação (CONFIG.replayPiecesWebhook): vídeo do gol logo depois do gol ----------
// O HaxBall não deixa pegar a gravação no meio sem parar. Então, uns segundos depois de cada gol, a sala para,
// manda o pedaço até ali e volta a gravar na mesma hora (nada se perde entre um pedaço e outro). O bot faz o
// vídeo do gol com esse pedaço e, no fim, junta todos num replay só. Os pedaços vão um atrás do outro, em ordem.
let pieceChain = Promise.resolve();
function scheduleCut() {
  const rec = M.rec;
  if (!rec || !replayRecording) return;
  clearTimeout(rec.timer);                     // outro gol logo depois: um pedaço só para os dois
  rec.timer = setTimeout(() => cutPiece(rec), Math.max(3, Number(CONFIG.replayCutSeconds) || 8) * 1000);
}
function cutPiece(rec) {
  clearTimeout(rec.timer); rec.timer = null;
  if (rec !== M.rec || !replayRecording) return;
  if (!room.getScores()) { rec.pending = true; return; }   // intervalo entre os tempos: corta quando o 2º começar
  rec.pending = false;
  const bytes = room.stopRecording();
  room.startRecording();
  if (bytes) sendPiece(rec, bytes, false, null);
}
function sendPiece(rec, bytes, final, embed) {
  const n = rec.n++, half = rec.half;
  rec.half = M.half;                           // o próximo pedaço começa neste tempo
  const lances = lancesJson({ versao: 2, partida: rec.id, pedaco: n, final, jogoInicial: half, ...(final ? { cartao: embed } : {}) });
  if (bytes.length > MAX_DISCORD_FILE) return console.warn("[x11] Pedaço da gravação grande demais para o Discord.");
  const files = [
    { name: `pedaco-${rec.id}-${n}.hbr2`, bytes, type: "application/octet-stream" },
    { name: "lances.json", bytes: new TextEncoder().encode(lances), type: "application/json" },
  ];
  const content = `Partida \`${rec.id}\`: pedaço ${n + 1}${final ? " (último)" : ""}`;
  const send = () => postToDiscord(CONFIG.replayPiecesWebhook, content, files, null);
  pieceChain = pieceChain.then(() => send().catch(() => new Promise((ok) => setTimeout(ok, 5000)).then(send))
    .catch((e) => console.warn("[x11] Não consegui enviar o pedaço da gravação:", e.message)));
}

// ===================== FIM DE JOGO =====================
function announceAddedTime() {
  S.addedTime = Math.min(CONFIG.maxAddedSeconds, Math.round(S.deadTime));
  S.regEndSent = true;
  alert(`[⏰] Tempo adicionado: ${S.addedTime} segundos. [${fmtTime(matchEnd() + S.addedTime)}]`);
}

// Fim do 1º tempo: guarda o que foi do tempo, para o jogo, troca os times e começa o 2º tempo
function endFirstHalf() {
  returnAbducted(true);
  S.ended = true;
  S.lastPlay = false;
  if (S.restart) endRestart(null);
  for (const c of [RED, BLUE]) M.xg[groupOf(c)] += S.xg[c];
  const sc = room.getScores();
  alert(`[⏸️] FIM DO 1º TEMPO! Red ${sc.red} x ${sc.blue} Blue`);
  info("[🔄] Intervalo: os times trocam de lado (quem era Red vira Blue). O 2º tempo começa em instantes.");
  M.nextHalf = true;
  if (CONFIG.halftimeVote && CONFIG.randomEvents && Math.random() < Number(CONFIG.halftimeVoteChance ?? 0.1)) openVote();
  setTimeout(() => room.stopGame(), 3000);
}

function endMatch() {
  if (S.ended) return;
  returnAbducted(true);
  if (CONFIG.halves > 1 && M.half === 1) return endFirstHalf();
  const sc0 = totalScore();
  if (CONFIG.shootout && !S.shootout && sc0.red === sc0.blue && teamPlayers(RED).length && teamPlayers(BLUE).length) {
    return startShootout();
  }
  S.ended = true;
  S.lastPlay = false;
  if (S.restart) endRestart(null);
  const sc = Object.assign({}, room.getScores(), totalScore());   // placar somando os tempos
  const so = S.shootout;
  const result = sc.red !== sc.blue ? `Vitória do ${sc.red > sc.blue ? "Red 🔴" : "Blue 🔵"}!`
    : so && so.winner ? `${TEAM_NAME[so.winner]} ${TEAM_ICON[so.winner]} venceu nos pênaltis (${so.goals[RED]} x ${so.goals[BLUE]})!`
    : "Empate!";
  alert(`[💥] Partida encerrada! Red ${sc.red} x ${sc.blue} Blue — ${result}` +
    (CONFIG.halves > 1 ? " (somando os 2 tempos)" : ""));
  const lines = Object.entries(S.stats)
    .filter(([, s]) => s.g || s.a || s.gc)
    .sort((a, b) => b[1].g - a[1].g || b[1].a - a[1].a)
    .map(([n, s]) => `${n}: ${s.g}G ${s.a}A${s.gc ? ` ${s.gc}GC` : ""}`);
  if (lines.length) info("[📊] " + lines.join(" | "));
  const xg = totalXg();
  if (CONFIG.xg) info(`[📊] xG (expectativa de gols): Red ${fmtXg(xg.red)} x ${fmtXg(xg.blue)} Blue`);
  emit("matchEnd", sc);
  M.finished = true;
  setTimeout(() => room.stopGame(), 3000);
}

// ===================== EVENTOS =====================
room.onRoomLink = (link) => {
  console.log("Link da sala:", link);
  console.log(`[x11] Script ${SCRIPT_VERSION} | powershot: força máx ${BALL_MAX_INVMASS}, ${POWER_LEVEL_SECONDS}s por nível`);
};

room.onPlayerJoin = (p) => {
  if (p.auth) playerAuth[p.id] = p.auth;
  logJoin(p);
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

room.onPlayerKicked = (p, reason, ban, by) => logKick(p, reason, ban, by);

room.onPlayerLeave = (p) => {
  logLeave(p);
  admins.delete(p.id);
  afk.delete(p.id);
  for (const t of [RED, BLUE]) if (gk[t] === p.id) gkLeft(t, p.name);
};

room.onPlayerTeamChange = (p) => {
  if (Date.now() < swapUntil) return;   // troca de times (!swap / intervalo)
  if (afk.has(p.id) && p.team !== 0) {   // AFK não entra em time
    room.setPlayerTeam(p.id, 0);
    err(`${p.name} está AFK. Ele precisa digitar !afk para voltar.`, null);
    return;
  }
  if (isSentOff(p) && p.team !== 0) {    // expulso não volta nesta partida
    room.setPlayerTeam(p.id, 0);
    err(`${p.name} foi expulso e só volta na próxima partida.`, null);
    return;
  }
  if (isDead(p) && p.team !== 0) {       // morto pela espada do chefão: só na próxima partida
    room.setPlayerTeam(p.id, 0);
    err(`💀 ${p.name} morreu na espada do chefão e só volta na próxima partida.`, null);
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
  if (M.nextHalf) { M.nextHalf = false; M.half = 2; }       // 2º tempo da mesma partida
  else M = newMatch();
  chatLogEvent(M.half === 2 ? "Começou o 2º tempo" : "Começou uma partida");
  S = freshState();
  gifFrames = [];
  if (M.half === 1) {                            // grava a partida inteira (os 2 tempos) para mandar o replay
    if (replayRecording) room.stopRecording();
    replayRecording = !!(CONFIG.replayWebhook || CONFIG.replayPiecesWebhook);
    if (replayRecording) room.startRecording();
    if (replayRecording && CONFIG.replayPiecesWebhook) {
      M.rec = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), n: 0, half: 1, timer: null, pending: false };
    }
  } else if (M.rec && M.rec.pending) cutPiece(M.rec);   // gol no fim do 1º tempo: o pedaço sai agora
  emit("gameStart", { half: M.half });
  clearTimeout(replayTimer); replayTimer = null;
  clearTimeout(varTimer); varTimer = null;
  anims = [];
  scheduleMatchEvents();
  if (M.half === 2) scheduleVotedEvent();
  scheduleVar();
  rainDropY = [];
  clearTimeout(offsideTimer); offsideTimer = null;
  tempAvatar = {};
  hideOffsideLines();
  parkBarrier();
  hidePowerBar();
  resetBall();
  for (const t of [RED, BLUE]) sendGkToGoal(t);
  if (M.half === 1) {
    alert(`[🤯] Começou a partida! ` + (CONFIG.halves > 1 ? `${CONFIG.halves} tempos de ${CONFIG.matchMinutes} minutos.` : `${CONFIG.matchMinutes} minutos.`));
  } else {
    const t = totalScore();
    alert(`[🤯] Começou o 2º tempo! Placar geral: Red ${t.red} x ${t.blue} Blue (o placar lá em cima mostra só o 2º tempo).`);
  }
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
  const halftime = M.nextHalf;
  emit("gameStop", { final: !!M.finished, halftime });
  if (!halftime) sendReplay(!!M.finished);
  if (halftime) {                                // intervalo: troca os times e começa o 2º tempo
    swapTeams();
    setTimeout(() => room.startGame(), 1500);
  } else if (M.finished && CONFIG.autoSwap) {    // fim da partida: troca os times para a próxima
    swapTeams();
  }
  if (!halftime) M = newMatch();               // partida acabou (ou o admin parou): a próxima começa do zero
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
  if (matchEventActive("snow")) room.setDiscProperties(BALL, { damping: CONFIG.snowBallDamping });
  S.lastStopTick = S.tick;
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
  S.ballPower = shotCtx.kind === "open" ? shotCtx.charge : 0;
  S.lastKickerId = p.id;
  recordShot(p, shotCtx);
  emit("kick", p);

  // Power no vermelho: andar de lado na hora do chute dá curva
  if (shotCtx.kind === "open" && shotCtx.charge >= RED_POWER_CHARGE && CONFIG.powerCurve > 0) startCurve(p, "power");

  // O impulso do chute já foi aplicado: volta a bola ao normal
  S.holder = null; S.holdTicks = 0; S.charge = 0;
  setBall(BALL_INVMASS, idleBallColor());

    const exempt = ["throw", "corner", "goalkick"].includes(S.lastKickRestartKind);
    S.lastKickRestartKind = null;
    S.lastKick = { id: p.id };
    if (exempt) { S.offsideSet = null; S.exemptPasser = p.id; }
    else { if (S.exemptPasser !== p.id) S.exemptPasser = null; recordOffside(p); }
  };

room.onTeamGoal = (team) => {
  if (S.ended) return;               // partida já acabou (gol depois do apito não conta)
  S.afterGoal = true;
  S.lastStopTick = S.tick;
  M.goals[groupOf(team)]++;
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
  {   // para o card do replay e o log do chat no Discord
    const own = scorer && scorer.team !== team, ast = scorer && !own && prev && prev.team === team && prev.id !== scorer.id ? prev : null;
    const who = !scorer ? "sem autor" : own ? `${scorer.name} (contra)` : scorer.name + (ast ? ` (assist. ${ast.name})` : "");
    const when = (CONFIG.halves > 1 ? halfLabel() + " " : "") + fmtTime(sc.time);
    (M.goalLog = M.goalLog || []).push(`${TEAM_TAG[team]} \`${when}\` ${dcEsc(who)}`);
    const tt = totalScore();
    M.lances.push({ tipo: "gol", jogo: M.half, tempo: sc.time, time: team, autor: scorer ? scorer.name : null,
      assist: ast ? ast.name : null, contra: !!own, placar: `${tt.red} x ${tt.blue}`, quando: when });
    chatLogEvent(`GOL do ${TEAM_NAME[team]}: ${who.replace(/[*_`~|]/g, "")} (${when})`);
    scheduleCut();
  }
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
  const tot = totalScore();
  info(M.half === 2 ? `Placar geral: Red ${tot.red} x ${tot.blue} Blue (2º tempo: Red ${sc.red} x ${sc.blue} Blue)`
    : `Placar: Red ${sc.red} x ${sc.blue} Blue`);
};

room.onGameTick = () => {
  if (S.ended) return;
  S.tick++;
  animTick();
  offsideAnimTick();
  const ball = room.getDiscProperties(BALL);
  if (!ball) return;
  gifRecordTick(ball);
  if (S.abducted.length) returnAbducted(false);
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
    slideTick(ball);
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
    alert(`[🔶] Última jogada do ${CONFIG.halves > 1 ? halfLabel() : "jogo"}.`);
  }
  if (S.lastPlay && (t >= S.lastPlayDeadline || S.restart)) endMatch();
};

// Powershot: quem fica com a bola sem disputa carrega até 3 níveis (33/66/100%).
// A bola muda de cor (branca > verde > amarela > vermelha) e fica mais "leve",
// então o próximo chute sai mais forte.
const POWER_LEVEL_SECONDS = configNumber("powershotLevelSeconds", 1.1);
const LEVEL_TICKS = Math.round(POWER_LEVEL_SECONDS * 60);   // frames por nível (original 60 = 1 s)
const CHARGE_STEP = 1 / (75 * POWER_LEVEL_SECONDS);         // velocidade de transição entre níveis (original 1/75)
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
  if (!CONFIG.powershot || matchEventActive("noPower")) {        // evento sem power: a bola não carrega
    if (S.charge || S.holder != null) { S.charge = 0; S.holder = null; S.holdTicks = 0; setBall(BALL_INVMASS, COLOR_WHITE); }
    return;
  }
  if (closest && !contested && (starPower(closest.id, "shot") || closest.team === goldTeam())) {   // estrela / bola de ouro: power cheio na hora
    S.holder = closest.id; S.charge = 1;
  } else if (closest && !contested) {
    if (S.holder === closest.id) S.holdTicks++;
    else { S.holder = closest.id; S.holdTicks = 0; S.charge = 0; }
    const target = Math.min(3, Math.floor(S.holdTicks / LEVEL_TICKS)) / 3;
    if (S.charge < target) S.charge = Math.min(target, S.charge + CHARGE_STEP);
  } else {
    S.holder = null; S.holdTicks = 0; S.charge = 0;
  }
  setBall(BALL_INVMASS + (kickMass(BALL_MAX_INVMASS) - BALL_INVMASS) * S.charge, goldTeam() ? COLOR_GOLD : powerColor(S.charge));
}

// ===================== COMANDOS =====================
const COMMANDS = {
  ajuda(p) {
    info("Comandos: !gk  !p (pausar; pausado, os 2 goleiros dão !p para voltar)  !up  !lado  !centro  !placar  !xg  !afk  !afks  !cartoes  !gif  !votar  !versao  |  t <mensagem> = chat do time", p.id);
    if (isAdmin(p)) info("Admin: !swap (com o jogo parado)  !carrinho on/off  !penalti  !evento (sem nome: lista)  !stamina on/off  !eventos on/off  !faltas on/off  !impedimento on/off  !powershot on/off  !duracao <min>  !reiniciar  (tecla P despausa)", p.id);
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
    const t = totalScore();
    info(`Red ${t.red} x ${t.blue} Blue — ${halfLabel()}, ${fmtTime(sc.time)} de ${CONFIG.matchMinutes}:00` +
      (M.half === 2 ? ` (2º tempo: Red ${sc.red} x ${sc.blue} Blue)` : ""), p.id);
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
  votar(p, args) {
    const v = M.vote;
    if (!v || !v.open) return err("Não tem votação aberta agora (ela abre no intervalo).", p.id);
    const n = parseInt(args[0], 10);
    if (!(n >= 1 && n <= v.options.length)) return err(`Vote com !votar 1, 2 ou 3.`, p.id);
    v.votes[p.id] = n - 1;
    info(`[🗳️] Voto registrado: ${MATCH_EVENTS.find((e) => e.name === v.options[n - 1]).label}.`, p.id);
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
  versao(p) {
    info(`[ℹ️] Script ${SCRIPT_VERSION} | powershot: ${CONFIG.powershot ? "ligado" : "DESLIGADO"}, força máx ${BALL_MAX_INVMASS} ` +
      `(normal ${BALL_INVMASS}), ${POWER_LEVEL_SECONDS}s por nível | estatísticas: ${typeof STATS !== "undefined" ? "ligadas" : "desligadas"}`, p.id);
  },
  xg(p) {
    const sc = room.getScores();
    if (!sc) return info("Nenhuma partida em andamento.", p.id);
    const t = totalScore(), xg = totalXg();
    info(`[📊] Gols: Red ${t.red} x ${t.blue} Blue | xG: Red ${fmtXg(xg.red)} x ${fmtXg(xg.blue)} Blue`, p.id);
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
    const names = {
      chuva: "rain", neve: "snow", stamina: "superStamina", cachorro: "dog", kakalvo: "dog", ovni: "ufo", abducao: "ufo",
      estrela: "star", batata: "hotPotato", tempo: "rewind", voltar: "rewind", rigoroso: "strictRef", deixa: "letPlay",
      sempower: "noPower", empurrao: "crowdPush", terremoto: "quake", virus: "virus",
      caos: "chaos", fimdomundo: "worldEnd", paralelo: "parallel", mutacao: "mutation", boss: "boss",
    };
    if (args[0] === "fim") return endAllEvents();
    if (args[0] === "ouro") {                    // prêmio do boss fight, para testar: bola de ouro para o time de quem digitou
      if (!gameRunning() || p.team === 0) return err("Entre num time, com o jogo rolando.", p.id);
      S.goldGroup = groupOf(p.team);
      startMatchEvent(MATCH_EVENTS.find((e) => e.name === "goldBall"), true);
      return alert(`[🟡] BOLA DE OURO para o ${TEAM_NAME[p.team]} ${TEAM_ICON[p.team]}: por ${CONFIG.bossGoldSeconds}s, todo chute sai com power cheio!`);
    }
    if (args[0] === "var") {
      S.forceVar = true;
      return info("[📺] A próxima decisão (lateral, escanteio/tiro de meta ou falta de carrinho) vai sair errada e o VAR vai revisar.", p.id);
    }
    const restartEvents = { vento: "strongCurve", perfeita: "perfectFreekick", pressao: "crowdPressure" };
    if (restartEvents[args[0]]) {
      const ev = RANDOM_EVENTS.find((e) => e.name === restartEvents[args[0]]);
      const r = S.restart;
      if (r && ev.kinds.includes(r.kind)) {      // vale na cobrança que está acontecendo
        r.event = ev.name;
        if (ev.name === "perfectFreekick" && r.bar) room.setDiscProperties(28, { y: r.y - 30, yspeed: 0 });
        return alert(ev.message(r));
      }
      S.forcedRestartEvent = ev.name;
      const where = ev.name === "strongCurve" ? "no próximo escanteio ou tiro livre"
        : ev.name === "crowdPressure" ? "no próximo pênalti" : "no próximo tiro livre";
      return info(`Evento guardado: vale ${where}.`, p.id);
    }
    const ev = MATCH_EVENTS.find((e) => e.name === names[(args[0] || "").toLowerCase()]);
    if (!ev || !gameRunning()) {
      return err("Use (com o jogo rolando): !evento chuva | neve | stamina | cachorro | ovni [jogador|bola] | estrela | batata | tempo | terremoto | virus | caos | " +
        "fimdomundo | paralelo | mutacao | boss | ouro | " +
        "rigoroso | deixa | sempower | empurrao | vento | perfeita | pressao | var | fim", p.id);
    }
    if (ev.ready && !ev.ready()) {
      return err(ev.name === "crowdPush" ? "O empurrão só acontece com um time perdendo por 2 ou mais."
        : ev.name === "rewind" ? "Agora não dá: a volta no tempo precisa de 6 s de bola rolando, sem gol nem bola parada."
        : (ev.name === "rain" || ev.name === "snow") && S.boss ? "Agora não dá: a espada do chefão está usando os discos da chuva. Espere o boss fight acabar."
        : "Agora não dá: espere a bola voltar a rolar.", p.id);
    }
    if (ev.name === "ufo" && args[1]) {
      const a = args[1].toLowerCase(), force = a.startsWith("jog") ? "player" : a.startsWith("bol") ? "ball" : null;
      if (!force) return err("Use: !evento ovni jogador | !evento ovni bola", p.id);
      if (force === "player" && !room.getPlayerList().some((q) => q.team !== 0 && gk[q.team] !== q.id)) {
        return err("O OVNI não leva goleiro: precisa de alguém no time sem !gk.", p.id);
      }
      startMatchEvent(ev);
      if (S.ufo) { S.ufo.force = force; S.ufo.actAt = Math.min(S.ufo.actAt, S.tick + 4 * 60); }
      return;
    }
    startMatchEvent(ev);
  },
  eventos(p, args) {
    if (!isAdmin(p)) return;
    CONFIG.randomEvents = args[0] !== "off";
    if (!CONFIG.randomEvents) endAllEvents();
    alert(`Eventos aleatórios ${CONFIG.randomEvents ? "ATIVADOS" : "DESATIVADOS"}.`);
  },
  gif(p) {
    if (!replayRecording) return err("O !gif não está ligado nesta sala.", p.id);
    const sc = room.getScores();
    if (!sc || !gameRunning()) return err("O !gif só funciona com o jogo rolando.", p.id);
    if (M.lances.filter((l) => l.tipo === "gif").length >= CONFIG.gifMaxPerMatch) return err("Esta partida já tem o máximo de !gif.", p.id);
    const wait = gifLastAt + CONFIG.gifCooldownSeconds * 1000 - Date.now();
    if (wait > 0) return err(`Espere ${Math.ceil(wait / 1000)} s para o próximo !gif.`, p.id);
    gifLastAt = Date.now();
    const t = totalScore(), when = (CONFIG.halves > 1 ? halfLabel() + " " : "") + fmtTime(sc.time);
    M.lances.push({ tipo: "gif", jogo: M.half, tempo: sc.time, por: p.name, placar: `${t.red} x ${t.blue}`, quando: when });
    info(`[🎬] Lance marcado por ${p.name}! O GIF dos últimos ${CONFIG.gifSeconds} s vai para o Discord quando a partida acabar.`);
  },
  carrinho(p, args) {
    if (!isAdmin(p)) return;
    CONFIG.tackles = args[0] !== "off";
    alert(`Carrinho ${CONFIG.tackles ? "ATIVADO" : "DESATIVADO"}.`);
  },
  cartoes(p) {
    const list = Object.values(M.cards).filter((c) => c.yellow || c.red || c.warnings);
    if (!list.length) return info("[🟨] Nenhum cartão nesta partida.", p.id);
    info("[🟨] " + list.map((c) => `${c.name}: ${c.red ? "🟥" : ""}${"🟨".repeat(c.yellow)}` +
      (c.warnings && !c.yellow && !c.red ? ` ${Math.min(c.warnings, CONFIG.tackleWarnings)} aviso(s)` : "")).join(" | "), p.id);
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
    alert(`Cada tempo agora tem ${m} minutos (vale a partir da próxima partida).`);
  },
  swap(p) {
    if (!isAdmin(p)) return err("Só admin pode trocar os times.", p.id);
    if (gameRunning()) return err("Use o !swap com o jogo parado (no intervalo a troca é automática).", p.id);
    swapTeams();
  },
  reiniciar(p) {
    if (!isAdmin(p)) return;
    room.stopGame();
    setTimeout(() => room.startGame(), 500);
  },
};

// Troca todos os jogadores de time de uma vez (Red <-> Blue), com os goleiros.
let swapUntil = 0;   // durante a troca, os times ficam com mais de 11 por um instante: não barra
function swapTeams() {
  swapUntil = Date.now() + 3000;
  for (const p of room.getPlayerList()) if (p.team !== 0) room.setPlayerTeam(p.id, other(p.team));
  [gk[RED], gk[BLUE]] = [gk[BLUE], gk[RED]];
  info("[🔄] Times trocados: quem era Red agora é Blue e vice-versa.");
}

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
  { const t = msg.match(/^t\s+(.+)$/is); chatLogPlayer(p, t ? t[1] : msg, t ? "team" : msg.startsWith("!") ? "cmd" : "chat"); }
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
  `[🐐] Cobranças: ${CONFIG.restartSeconds}s para cobrar (pênalti: ${CONFIG.penaltySeconds}s, com o tempo no gramado), senão é revertida para o outro time. No lateral, quanto mais você espera, mais forte (a cor da bola mostra).`,
  `[🐐] Stamina: segure o X por ${CONFIG.staminaChargeSeconds}s e solte para ganhar ${CONFIG.staminaSeconds}s de arrancada (o avatar conta os segundos). Depois, ${CONFIG.staminaCooldownSeconds}s de descanso.`,
  "[🐐] Cada time tem até 3 pausas com !p. Para voltar, os dois goleiros digitam !p.",
  "[💬] Chat do time: escreva t antes da mensagem (ex.: t toca no meio). Só o seu time vê. Apertar X 2x rápido pede a bola e avisa o time.",
  "[💤] Vai sair um pouco? Digite !afk (ninguém te coloca no time até você digitar !afk de novo).",
  ...(CONFIG.tackles ? [`[🦵] Carrinho: aperte o X correndo perto de quem está com a bola. Pegou a bola primeiro, limpo; pegou o jogador, falta: ${CONFIG.tackleWarnings} avisos e depois amarelo. Último homem = vermelho.`] : []),
  ...(CONFIG.replayWebhook || CONFIG.replayPiecesWebhook ? ["[🎬] Fez um golaço? Digite !gif: no fim da partida o lance vai para o Discord (os gols vão sozinhos)."] : []),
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