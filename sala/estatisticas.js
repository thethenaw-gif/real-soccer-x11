/*
 * Estatísticas da sala Real Soccer x11 (extensão opcional)
 *
 * Conta tudo que cada jogador faz na partida (gols, passes, desarmes, defesas, km corridos, xG...),
 * anuncia o craque da partida, dá o comando !stats e, se tiver webhook, manda a súmula para o Discord
 * (lida pelo bot da pasta bot-discord).
 *
 * Como usar: cole no console do headless DEPOIS do sala-x11.js (ou use o gerador, que junta os dois).
 * Sem este arquivo a sala funciona igual, só sem estatísticas.
 */

// ===================== CONFIGURAÇÃO DAS ESTATÍSTICAS =====================
const STATS = {
  discordWebhook: "",              // webhook do canal de súmulas (Discord: Editar canal > Integrações > Webhooks). "" = não envia
  minPlayers: 5,                   // mínimo de jogadores em cada time para a partida contar no ranking do Discord
};

if (typeof onX11 !== "function") throw new Error("Cole primeiro o sala-x11.js e depois este arquivo.");

// ===================== ESTATÍSTICAS =====================
// Conta tudo que cada jogador faz na partida. No fim, manda a súmula para um canal do Discord
// (webhook): uma mensagem para o pessoal ver e o arquivo partida.json, que o bot lê e soma no ranking.
// Cada jogador é identificado pela "auth" do Haxball (uma chave fixa do navegador dele), então
// trocar de nick não zera nada. O vínculo auth -> conta do Discord é feito pelo admin no bot (/vincular).
//
// Como cada coisa é contada:
//   passe: chute (ou cobrança) e o próximo a tocar é um companheiro (certo) ou um adversário (errado).
//          Chute ao gol não conta como passe. Se a bola sair e a cobrança for do adversário, passe errado.
//   passe decisivo: o passe certo que deixou o companheiro chutar ao gol.
//   interceptação: tomou a bola de um passe do adversário. desarme: tomou a bola do pé do adversário.
//   defesa: o goleiro tocou num chute que ia no gol. bloqueio: outro jogador tocou nesse chute.
//   distância: soma do quanto o boneco andou (campo de 105 m).

// Estado das estatísticas da partida atual (zerado a cada partida)
function freshStats() {
  return {
    ps: {},                  // estatísticas de cada jogador: auth -> {...}
    pass: null,              // passe no ar: { id, name, team, tick }
    lastPass: null,          // último passe certo (para o passe decisivo)
    noTackle: false,         // o próximo toque é a cobrança de uma bola parada
    poss: { A: 0, B: 0 },    // frames de posse de cada time (A = começou de Red, B = começou de Blue)
    totalTicks: 0,           // frames jogados na partida (somando os 2 tempos)
    goalLog: [],             // gols da partida (para a súmula)
    lastPos: {},             // última posição medida de cada jogador (distância percorrida)
    report: null,            // súmula pronta no fim da partida
    reportSend: false,       // a súmula vai para o Discord
  };
}
let ST = freshStats();

const STATS_EVERY = 6;                // frames entre cada medida de distância/tempo (10x por segundo)
const MAX_STEP = 6 * STATS_EVERY;     // andar mais que isso entre duas medidas = teleporte (não conta)
const authOf = {};                    // id do jogador -> auth (o Haxball só informa a auth na entrada)

function blankStats(auth, name) {
  return {
    auth, name, ticks: { A: 0, B: 0 }, yellow: 0, red: 0, gkTicks: 0, dist: 0, touches: 0, possTicks: 0,
    goals: 0, assists: 0, ownGoals: 0, shots: 0, onTarget: 0, xg: 0,
    passes: 0, passesOk: 0, keyPasses: 0, tackles: 0, interceptions: 0, blocks: 0,
    saves: 0, conceded: 0, fouls: 0, fouled: 0, offsides: 0, sprints: 0, penaltiesWon: 0,
  };
}

// Estatísticas do jogador nesta partida (criadas no primeiro uso)
function pstat(id, name) {
  const p = room.getPlayer(id);
  const auth = authOf[id] || "nick:" + (p ? p.name : name);
  const s = ST.ps[auth] || (ST.ps[auth] = blankStats(auth, p ? p.name : name));
  if (p) s.name = p.name;
  return s;
}

// Chamado quando a bola passa a ser de outro jogador (registerTouch)
function statTouch(p, prev) {
  const s = pstat(p.id, p.name);
  s.touches++;
  // Chute ao gol que ainda estava indo: defesa do goleiro ou bloqueio
  const shot = S.lastShot;
  let stoppedShot = false;
  if (shot && shot.onTarget && !shot.stopped && shot.team !== p.team && S.tick - shot.tick < 150) {
    shot.stopped = stoppedShot = true;
    if (gk[p.team] === p.id) s.saves++;
    else s.blocks++;
  }
  const afterRestart = ST.noTackle;
  ST.noTackle = false;
  const pass = ST.pass;
  if (pass && pass.id !== p.id) {
    const from = pstat(pass.id, pass.name);
    from.passes++;
    if (pass.team === p.team) {
      from.passesOk++;
      ST.lastPass = { from: pass.id, name: pass.name, to: p.id, tick: S.tick };
    } else {
      s.interceptions++;
    }
    ST.pass = null;
  } else if (pass && pass.id === p.id) {
    ST.pass = null;                               // chutou para frente e foi buscar: condução, não passe
  } else if (prev && prev.team !== p.team && prev.id != null && !stoppedShot && !afterRestart &&
             !(shot && shot.kicker === prev.id && S.tick - shot.tick < 180) && nearBall(prev.id, 40)) {
    s.tackles++;                                 // tirou a bola do pé do adversário (bola solta não conta)
  }
}

// O jogador está a menos de `gap` da bola (borda a borda)
function nearBall(id, gap) {
  const d = room.getPlayerDiscProperties(id), b = room.getDiscProperties(BALL);
  return !!(d && b && Math.hypot(d.x - b.x, d.y - b.y) - d.radius - b.radius < gap);
}

// Chamado em todo chute, depois do recordShot
function statKick(p) {
  const shot = S.lastShot && S.lastShot.kicker === p.id && S.lastShot.tick === S.tick ? S.lastShot : null;
  if (shot) {
    const s = pstat(p.id, p.name);
    s.shots++;
    if (shot.onTarget) s.onTarget++;
    s.xg += shot.xg;
    const lp = ST.lastPass;
    if (lp && lp.to === p.id && S.tick - lp.tick < 300) pstat(lp.from, lp.name).keyPasses++;
    ST.lastPass = null;
    ST.pass = null;
    return;
  }
  ST.pass = { id: p.id, name: p.name, team: p.team, tick: S.tick };
}

// A bola parou (saiu, falta, impedimento) com um passe no ar
function statRestart(team) {
  const pass = ST.pass;
  ST.pass = null;
  ST.noTackle = true;                             // quem cobrar não "desarmou" ninguém
  if (pass && team !== pass.team) {
    const from = pstat(pass.id, pass.name);
    from.passes++;
  }
}

function statGoal(team, scorer, assist, deflectedBy) {
  const sc = room.getScores();
  const keeper = gk[other(team)];
  if (keeper != null && teamPlayers(other(team)).some((p) => p.id === keeper)) pstat(keeper).conceded++;
  const shot = S.lastShot;
  const ev = { time: Math.round(sc.time), half: M.half, team: groupOf(team), scorer: null, assist: null, ownGoal: false,
    penalty: !!(shot && scorer && shot.kicker === scorer.id && shot.kind === "penalty"), deflectedBy: deflectedBy || null };
  if (scorer) {
    const s = pstat(scorer.id, scorer.name);
    ev.scorer = s.auth;
    if (scorer.team !== team) { s.ownGoals++; ev.ownGoal = true; }
    else s.goals++;
    if (shot && shot.kicker === scorer.id && !shot.onTarget) { s.onTarget++; shot.onTarget = true; }   // a curva entrou
  }
  if (assist) { const a = pstat(assist.id, assist.name); a.assists++; ev.assist = a.auth; }
  ST.goalLog.push(ev);
  ST.pass = null; ST.lastPass = null;
}

// Medidas a cada STATS_EVERY frames: tempo em campo, distância, posse
function statsTick() {
  if (S.restart == null && !S.afterGoal && S.touches[0]) {
    ST.poss[groupOf(S.touches[0].team)] += 1;
    const owner = S.touches[0];
    if (owner.id != null) pstat(owner.id, owner.name).possTicks++;
  }
  if (S.tick % STATS_EVERY) return;
  ST.totalTicks += STATS_EVERY;
  for (const p of room.getPlayerList()) {
    if (p.team === 0) continue;
    const d = room.getPlayerDiscProperties(p.id);
    if (!d) continue;
    const s = pstat(p.id, p.name);
    s.ticks[groupOf(p.team)] += STATS_EVERY;
    if (gk[p.team] === p.id) s.gkTicks += STATS_EVERY;
    const last = ST.lastPos[p.id];
    if (last) {
      const step = Math.hypot(d.x - last.x, d.y - last.y);
      if (step < MAX_STEP) s.dist += step;
    }
    ST.lastPos[p.id] = { x: d.x, y: d.y };
  }
}

// Nota de 0 a 10 (6 = jogo normal)
function rating(s, won, lost, isGk, fullTicks) {
  let r = 6
    + 1.0 * s.goals + 0.7 * s.assists - 0.8 * s.ownGoals
    + 0.4 * s.xg + 0.1 * s.onTarget + 0.3 * s.keyPasses
    + 0.04 * s.passesOk - 0.06 * (s.passes - s.passesOk)
    + 0.15 * s.tackles + 0.12 * s.interceptions + 0.12 * s.blocks
    - 0.15 * s.fouls - 0.05 * s.offsides - 0.5 * s.yellow - 1.5 * s.red
    + (won ? 0.4 : lost ? -0.3 : 0);
  if (isGk) {
    r += 0.45 * s.saves - 0.35 * s.conceded;
    if (s.conceded === 0 && s.gkTicks >= fullTicks * 0.5) r += 0.6;   // não levou gol
  }
  return Math.round(clamp(r, 1, 10) * 10) / 10;
}

const KM = (units) => units * UNITS_TO_M / 1000;
const fmtKm = (units) => KM(units).toFixed(2).replace(".", ",") + " km";

// Monta a súmula da partida (o que vai para o Discord)
// sc: placar somando os tempos, pela cor do fim da partida ({ red, blue }).
// "red"/"blue" na súmula = a cor com que o time TERMINOU a partida.
function buildMatchReport(sc) {
  const total = Math.max(1, ST.totalTicks);
  const colorName = (g) => (colorOfGroup(g) === RED ? "red" : "blue");
  const possRed = ST.poss[groupOf(RED)], possBlue = ST.poss[groupOf(BLUE)];
  const possTotal = Math.max(1, possRed + possBlue);
  const players = Object.values(ST.ps).map((s) => {
    const team = colorOfGroup(s.ticks.A >= s.ticks.B ? "A" : "B");
    const played = s.ticks.A + s.ticks.B;
    const isGk = s.gkTicks > played * 0.5;
    const my = team === RED ? sc.red : sc.blue, their = team === RED ? sc.blue : sc.red;
    const result = my > their ? "V" : my < their ? "D" : "E";
    return {
      auth: s.auth, name: s.name, team: team === RED ? "red" : "blue", gk: isGk, result,
      seconds: Math.round(played / 60), km: Math.round(KM(s.dist) * 1000) / 1000,
      goals: s.goals, assists: s.assists, ownGoals: s.ownGoals,
      shots: s.shots, onTarget: s.onTarget, xg: Math.round(s.xg * 100) / 100,
      passes: s.passes, passesOk: s.passesOk, keyPasses: s.keyPasses,
      tackles: s.tackles, interceptions: s.interceptions, blocks: s.blocks,
      saves: s.saves, conceded: isGk ? s.conceded : 0, cleanSheet: isGk && s.conceded === 0 && s.gkTicks >= total * 0.5,
      fouls: s.fouls, fouled: s.fouled, yellow: s.yellow, red: s.red, penaltiesWon: s.penaltiesWon, offsides: s.offsides, sprints: s.sprints,
      touches: s.touches, possession: Math.round(s.possTicks / Math.max(1, played) * 1000) / 10,
      rating: rating(s, result === "V", result === "D", isGk, total),
    };
  }).filter((p) => p.seconds >= 30);    // ficou menos de 30 s em campo: não entra
  const eligible = players.filter((p) => p.seconds >= total / 60 * 0.3);
  const mvp = eligible.slice().sort((a, b) => b.rating - a.rating || b.goals - a.goals)[0] || null;
  if (mvp) mvp.mvp = true;
  return {
    v: 1,
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    room: CONFIG.roomName,
    date: new Date().toISOString(),
    seconds: Math.round(total / 60),
    score: { red: sc.red, blue: sc.blue },
    xg: { red: Math.round(totalXg().red * 100) / 100, blue: Math.round(totalXg().blue * 100) / 100 },
    possession: { red: Math.round(possRed / possTotal * 100), blue: 100 - Math.round(possRed / possTotal * 100) },
    halves: CONFIG.halves,
    goals: ST.goalLog.map((g) => Object.assign({}, g, { team: colorName(g.team) })),
    shootout: S.shootout && S.shootout.winner ? {
      red: S.shootout.goals[RED], blue: S.shootout.goals[BLUE], winner: S.shootout.winner === RED ? "red" : "blue",
    } : null,
    mvp: mvp ? mvp.auth : null,
    players,
  };
}

// Quantos jogadores cada time teve (para não contar treino com 2 pessoas)
function reportCounts(report) {
  const n = { red: 0, blue: 0 };
  for (const p of report.players) n[p.team]++;
  return n;
}

function announceReport(report) {
  const mvp = report.players.find((p) => p.mvp);
  if (mvp) alert(`[⭐] Craque da partida: ${mvp.name} (nota ${fmtNota(mvp.rating)})`);
  const by = (k) => report.players.slice().sort((a, b) => b[k] - a[k])[0];
  const runner = by("km"), passer = by("passesOk");
  const parts = [];
  if (runner && runner.km > 0) parts.push(`🏃 ${runner.name} correu ${runner.km.toFixed(2).replace(".", ",")} km`);
  if (passer && passer.passesOk > 0) parts.push(`🎯 ${passer.name} acertou ${passer.passesOk}/${passer.passes} passes`);
  const keeper = report.players.filter((p) => p.gk).sort((a, b) => b.saves - a.saves)[0];
  if (keeper && keeper.saves > 0) parts.push(`🧤 ${keeper.name} fez ${keeper.saves} defesa${keeper.saves > 1 ? "s" : ""}`);
  parts.push(`⏱️ posse Red ${report.possession.red}% x ${report.possession.blue}% Blue`);
  info("[📊] " + parts.join(" | "));
}

// ---------- Envio para o Discord ----------
const PENDING_KEY = "x11-sumulas-pendentes";   // súmulas que não conseguiram ser enviadas (tenta de novo depois)
const MAX_REPLAY_BYTES = 9.5 * 1024 * 1024;     // limite de arquivo do Discord é 10 MB

function discordEmbed(r) {
  const nameOf = (auth) => (r.players.find((p) => p.auth === auth) || { name: "?" }).name;
  const goals = r.goals.map((g) => {
    const icon = g.team === "red" ? "🔴" : "🔵";
    const when = (r.halves > 1 ? `${g.half}ºT ` : "") + fmtTime(g.time);
    if (!g.scorer) return `${icon} \`${when}\` gol`;
    let line = `${icon} \`${when}\` ${nameOf(g.scorer)}${g.ownGoal ? " (contra)" : g.penalty ? " (pênalti)" : ""}`;
    if (g.assist) line += ` · assist. ${nameOf(g.assist)}`;
    return line;
  });
  const top = (k, fmt) => {
    const p = r.players.slice().sort((a, b) => b[k] - a[k])[0];
    return p && p[k] > 0 ? `${p.name} · ${fmt(p)}` : "—";
  };
  const mvp = r.players.find((p) => p.mvp);
  const fields = [
    { name: "⭐ Craque da partida", value: mvp ? `**${mvp.name}** · nota ${fmtNota(mvp.rating)}` : "—", inline: false },
    { name: "📊 xG", value: `${fmtXg(r.xg.red)} x ${fmtXg(r.xg.blue)}`, inline: true },
    { name: "⏱️ Posse", value: `${r.possession.red}% x ${r.possession.blue}%`, inline: true },
    { name: "🏃 Mais correu", value: top("km", (p) => p.km.toFixed(2).replace(".", ",") + " km"), inline: true },
    { name: "🎯 Mais passes certos", value: top("passesOk", (p) => `${p.passesOk}/${p.passes}`), inline: true },
    { name: "🛡️ Mais roubadas", value: top("recoveries", (p) => `${p.recoveries}`), inline: true },
    { name: "🧤 Mais defesas", value: top("saves", (p) => `${p.saves}`), inline: true },
  ];
  return {
    title: `🔴 Red ${r.score.red} x ${r.score.blue} Blue 🔵` + (r.shootout ? ` · pênaltis ${r.shootout.red} x ${r.shootout.blue}` : ""),
    description: goals.length ? goals.join("\n") : "Sem gols.",
    color: r.score.red > r.score.blue || (r.shootout && r.shootout.winner === "red") ? 0xE56E56
      : r.score.blue > r.score.red || (r.shootout && r.shootout.winner === "blue") ? 0x5689E5 : 0xC7C7C7,
    fields,
    footer: { text: `${r.room} · ${fmtTime(r.seconds)} de jogo · ${r.players.length} jogadores` },
    timestamp: r.date,
  };
}

function loadPending() {
  try { return JSON.parse(localStorage.getItem(PENDING_KEY) || "[]"); } catch (e) { return []; }
}
function savePending(list) {
  try { localStorage.setItem(PENDING_KEY, JSON.stringify(list.slice(-30))); } catch (e) { /* sem espaço */ }
}

function postReport(report, replay) {
  const form = new FormData();
  // Campo auxiliar só para o embed (não vai no arquivo)
  const forEmbed = Object.assign({}, report, {
    players: report.players.map((p) => Object.assign({}, p, { recoveries: p.tackles + p.interceptions })),
  });
  const attachments = [{ id: 0, filename: "partida.json" }];
  form.append("files[0]", new Blob([JSON.stringify(report)], { type: "application/json" }), "partida.json");
  if (replay && replay.length <= MAX_REPLAY_BYTES) {
    const day = report.date.slice(0, 16).replace(/[-:T]/g, "");
    attachments.push({ id: 1, filename: `replay-${day}.hbr2` });
    form.append("files[1]", new Blob([replay], { type: "application/octet-stream" }), `replay-${day}.hbr2`);
  }
  form.append("payload_json", JSON.stringify({
    username: "Súmula x11", embeds: [discordEmbed(forEmbed)], attachments,
    allowed_mentions: { parse: [] },
  }));
  return fetch(STATS.discordWebhook + (STATS.discordWebhook.includes("?") ? "&" : "?") + "wait=true",
    { method: "POST", body: form })
    .then((res) => { if (!res.ok) throw new Error("Discord respondeu " + res.status); });
}

// Manda a súmula (e as que ficaram pendentes antes). Se falhar, guarda para a próxima.
function sendReport(report, replay) {
  if (!STATS.discordWebhook) return;
  const pending = loadPending();
  const queue = pending.concat(report ? [{ report, replay }] : []);
  savePending(queue.map((q) => ({ report: q.report })));   // replay não cabe no armazenamento do navegador
  (async () => {
    const failed = [];
    for (const q of queue) {
      try {
        await postReport(q.report, q.replay);
        console.log("[x11] Súmula enviada para o Discord:", q.report.id);
      } catch (e) {
        console.warn("[x11] Não consegui enviar a súmula para o Discord (vou tentar na próxima partida):", e.message);
        failed.push({ report: q.report });
      }
    }
    savePending(failed);
  })();
}

// ===================== LIGAÇÃO COM A SALA =====================
onX11("join", (p) => { if (p.auth) authOf[p.id] = p.auth; });
onX11("gameStart", (info) => {
  if (info && info.half > 1) {         // 2º tempo: continua somando (só esquece o lance que estava no ar)
    ST.pass = null; ST.lastPass = null; ST.lastPos = {}; ST.noTackle = false;
    return;
  }
  ST = freshStats();
});
onX11("touch", statTouch);
onX11("kick", statKick);
onX11("restart", statRestart);
onX11("goal", statGoal);
onX11("tick", statsTick);
onX11("sprint", (p) => { pstat(p.id, p.name).sprints++; });
onX11("offside", (p) => { pstat(p.id, p.name).offsides++; });
onX11("card", (p, color) => { pstat(p.id, p.name)[color]++; });   // color: "yellow" | "red"
onX11("foul", (fouler, carrier, isPenalty) => {
  pstat(fouler.id, fouler.name).fouls++;
  pstat(carrier.id, carrier.name).fouled++;
  if (isPenalty) pstat(carrier.id, carrier.name).penaltiesWon++;
});
onX11("matchEnd", (sc) => {
  ST.report = buildMatchReport(sc);
  announceReport(ST.report);
  const n = reportCounts(ST.report);
  ST.reportSend = !!STATS.discordWebhook && n.red >= STATS.minPlayers && n.blue >= STATS.minPlayers;
  if (STATS.discordWebhook && !ST.reportSend) {
    info(`[📊] Menos de ${STATS.minPlayers} jogadores em um dos times: esta partida não conta no ranking.`);
  }
});
onX11("gameStop", (info) => {
  if (info && info.halftime) return;   // intervalo: a partida continua
  if (ST.report && ST.reportSend) sendReport(ST.report, null);   // o replay vai pelo webhook de replays da sala
  ST.report = null; ST.reportSend = false;
});

// Nota de cada jogador para a fila da disputa de pênaltis
X11.rating = (p, isGk) => rating(pstat(p.id, p.name), false, false, isGk, Math.max(1, ST.totalTicks));

// Comando !stats: os números do próprio jogador nesta partida
COMMANDS.stats = (p) => {
  if (!gameRunning()) return info("Nenhuma partida em andamento.", p.id);
  const s = pstat(p.id, p.name);
  const parts = [`${s.goals} gol${s.goals === 1 ? "" : "s"}`, `${s.assists} assist.`,
    `${s.shots} chute${s.shots === 1 ? "" : "s"} (${s.onTarget} no gol)`,
    `${s.passesOk}/${s.passes} passes`, `${s.tackles + s.interceptions} roubadas`, fmtKm(s.dist)];
  if (gk[p.team] === p.id || s.saves) parts.push(`${s.saves} defesa${s.saves === 1 ? "" : "s"}`);
  info(`[📊] ${p.name}: ${parts.join(" · ")}`, p.id);
};
COMMANDS.eu = COMMANDS.stats;
const ajudaSemStats = COMMANDS.ajuda;
COMMANDS.ajuda = (p) => { ajudaSemStats(p); info("Estatísticas: !stats (seus números nesta partida)", p.id); };

console.log("[x11] Estatísticas ligadas" + (STATS.discordWebhook ? " (com súmula no Discord)." : " (sem Discord)."));
