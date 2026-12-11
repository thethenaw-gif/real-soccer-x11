// Contas do ranking: junta as súmulas das partidas por jogador e monta rankings e prêmios.
// Não depende do Discord (dá para testar sozinho).

// ---------- Períodos (horário de Brasília, UTC-3, sem horário de verão) ----------
const BRT = -3 * 3600 * 1000;
const DIA = 24 * 3600 * 1000;

// Converte um instante para o "relógio" de Brasília (usando os campos UTC do Date)
const brt = (ms) => new Date(ms + BRT);
const deBrt = (d) => d.getTime() - BRT;

function inicioDaSemana(ms) {             // segunda-feira 00:00 de Brasília
  const d = brt(ms);
  const diasDesdeSegunda = (d.getUTCDay() + 6) % 7;
  d.setUTCHours(0, 0, 0, 0);
  return deBrt(d) - diasDesdeSegunda * DIA;
}
function inicioDoMes(ms, deslocamento = 0) {
  const d = brt(ms);
  return deBrt(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + deslocamento, 1)));
}
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto",
  "setembro", "outubro", "novembro", "dezembro"];
const dataCurta = (ms) => { const d = brt(ms); return `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}`; };

const PERIODOS = {
  "semana": "Esta semana",
  "semana-passada": "Semana passada",
  "mes": "Este mês",
  "mes-passado": "Mês passado",
  "geral": "Geral",
};

// { de, ate, nome } em milissegundos
function periodo(nome, agora = Date.now()) {
  switch (nome) {
    case "semana": { const de = inicioDaSemana(agora); return { de, ate: Infinity, nome: `Semana de ${dataCurta(de)}` }; }
    case "semana-passada": {
      const ate = inicioDaSemana(agora), de = ate - 7 * DIA;
      return { de, ate, nome: `Semana de ${dataCurta(de)} a ${dataCurta(ate - DIA)}` };
    }
    case "mes": { const de = inicioDoMes(agora); return { de, ate: Infinity, nome: `Mês de ${MESES[brt(de).getUTCMonth()]}` }; }
    case "mes-passado": {
      const de = inicioDoMes(agora, -1), ate = inicioDoMes(agora);
      return { de, ate, nome: `Mês de ${MESES[brt(de).getUTCMonth()]}` };
    }
    default: return { de: 0, ate: Infinity, nome: "Geral" };
  }
}

// Semana em forma de chave ("2026-11-23"), para saber se a premiação já foi postada
const chaveDaSemana = (ms) => new Date(inicioDaSemana(ms) + 12 * 3600 * 1000).toISOString().slice(0, 10);

// ---------- Somar ----------
const CAMPOS = ["goals", "assists", "ownGoals", "shots", "onTarget", "xg", "passes", "passesOk", "keyPasses",
  "tackles", "interceptions", "blocks", "saves", "conceded", "fouls", "fouled", "penaltiesWon", "offsides",
  "sprints", "touches", "km", "seconds", "yellow", "red"];

// db: { partidas: { id: súmula }, vinculos: { auth: discordId } }
function somar(db, faixa) {
  const jogadores = new Map();
  const partidas = Object.values(db.partidas)
    .filter((m) => { const t = Date.parse(m.date); return t >= faixa.de && t < faixa.ate; })
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
  for (const m of partidas) {
    for (const p of m.players) {
      const discord = db.vinculos[p.auth] || null;
      const chave = discord ? "d:" + discord : "a:" + p.auth;
      let t = jogadores.get(chave);
      if (!t) {
        t = { chave, discord, auths: new Set(), nick: p.name, jogos: 0, vitorias: 0, empates: 0, derrotas: 0,
          notaTotal: 0, mvps: 0, jogosGoleiro: 0, semSofrer: 0 };
        for (const c of CAMPOS) t[c] = 0;
        jogadores.set(chave, t);
      }
      t.auths.add(p.auth);
      t.nick = p.name;                       // fica o nick mais recente
      t.jogos++;
      if (p.result === "V") t.vitorias++; else if (p.result === "E") t.empates++; else t.derrotas++;
      t.notaTotal += p.rating || 0;
      if (p.mvp) t.mvps++;
      if (p.gk) t.jogosGoleiro++;
      if (p.cleanSheet) t.semSofrer++;
      for (const c of CAMPOS) t[c] += p[c] || 0;
    }
  }
  for (const t of jogadores.values()) {
    t.nota = t.jogos ? t.notaTotal / t.jogos : 0;
    t.roubadas = t.tackles + t.interceptions;
    t.participacoes = t.goals + t.assists;
    t.precisao = t.passes ? t.passesOk / t.passes : 0;
  }
  return { jogadores, partidas };
}

// ---------- Categorias do ranking ----------
const num = (x, casas = 0) => x.toFixed(casas).replace(".", ",");
const pl = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const CATEGORIAS = {
  gols:          { nome: "⚽ Gols",                valor: (t) => t.goals,         texto: (t) => pl(t.goals, "gol", "gols") },
  assistencias:  { nome: "👟 Assistências",        valor: (t) => t.assists,       texto: (t) => `${t.assists} assist.` },
  participacoes: { nome: "🔥 Gols + assistências", valor: (t) => t.participacoes, texto: (t) => `${t.goals}G ${t.assists}A` },
  km:            { nome: "🏃 Distância",           valor: (t) => t.km,            texto: (t) => `${num(t.km, 1)} km` },
  passes:        { nome: "🎯 Passes certos",       valor: (t) => t.passesOk,      texto: (t) => `${t.passesOk} (${num(t.precisao * 100)}%)` },
  precisao:      { nome: "📐 Precisão de passe",   valor: (t) => t.precisao,      texto: (t) => `${num(t.precisao * 100)}% de ${t.passes}`,
                   aceita: (t, min) => t.passes >= 20 * min },
  decisivos:     { nome: "🔑 Passes decisivos",    valor: (t) => t.keyPasses,     texto: (t) => `${t.keyPasses}` },
  roubadas:      { nome: "🛡️ Desarmes + interceptações", valor: (t) => t.roubadas, texto: (t) => `${t.tackles} des. + ${t.interceptions} int.` },
  defesas:       { nome: "🧤 Defesas",             valor: (t) => t.saves,         texto: (t) => pl(t.saves, "defesa", "defesas") },
  "sem-sofrer":  { nome: "🧱 Jogos sem sofrer gol", valor: (t) => t.semSofrer,    texto: (t) => pl(t.semSofrer, "jogo", "jogos") },
  xg:            { nome: "📊 xG",                  valor: (t) => t.xg,            texto: (t) => `${num(t.xg, 2)} xG (${pl(t.goals, "gol", "gols")})` },
  chutes:        { nome: "💥 Chutes no gol",       valor: (t) => t.onTarget,      texto: (t) => `${t.onTarget} de ${t.shots}` },
  nota:          { nome: "📈 Nota média",          valor: (t) => t.nota,          texto: (t) => `${num(t.nota, 2)} em ${pl(t.jogos, "jogo", "jogos")}`,
                   aceita: (t, min) => t.jogos >= min },
  mvps:          { nome: "⭐ Craque da partida",   valor: (t) => t.mvps,          texto: (t) => `${t.mvps}x`,
                   desempate: (t) => t.nota },
  vitorias:      { nome: "🏆 Vitórias",            valor: (t) => t.vitorias,      texto: (t) => `${t.vitorias}V ${t.empates}E ${t.derrotas}D` },
  jogos:         { nome: "📅 Jogos",               valor: (t) => t.jogos,         texto: (t) => pl(t.jogos, "jogo", "jogos") },
};

// minJogos: mínimo de partidas para categorias de média (nota, precisão)
function ranking(soma, categoria, minJogos = 3) {
  const c = CATEGORIAS[categoria];
  return [...soma.jogadores.values()]
    .filter((t) => c.valor(t) > 0 && (!c.aceita || c.aceita(t, minJogos)))
    .sort((a, b) => c.valor(b) - c.valor(a) || (c.desempate ? c.desempate(b) - c.desempate(a) : 0) || a.jogos - b.jogos);
}

// ---------- Prêmios ----------
const PREMIOS = [
  { titulo: "⭐ Craque",       categoria: "mvps",         sobre: "mais vezes craque da partida" },
  { titulo: "⚽ Artilheiro",   categoria: "gols" },
  { titulo: "👟 Garçom",       categoria: "assistencias" },
  { titulo: "🎯 Maestro",      categoria: "passes",       sobre: "mais passes certos" },
  { titulo: "🛡️ Xerife",       categoria: "roubadas",     sobre: "mais desarmes e interceptações" },
  { titulo: "🧤 Paredão",      categoria: "defesas" },
  { titulo: "🏃 Maratonista",  categoria: "km",           sobre: "quem mais correu" },
  { titulo: "📈 Mais regular", categoria: "nota",         sobre: "melhor nota média" },
];

function premiacao(soma, minJogos) {
  return PREMIOS.map((p) => {
    const lista = ranking(soma, p.categoria, minJogos);
    const c = CATEGORIAS[p.categoria];
    const topo = lista.length ? c.valor(lista[0]) : null;
    // Empate no primeiro lugar: todos levam (se o desempate também empatar)
    const vencedores = lista.filter((t) => c.valor(t) === topo &&
      (!c.desempate || c.desempate(t) === c.desempate(lista[0])));
    return { ...p, vencedores, texto: c.texto };
  });
}

// ---------- Ficha de um jogador ----------
function ficha(t) {
  const linhas = [
    `**${pl(t.jogos, "jogo", "jogos")}** · ${t.vitorias}V ${t.empates}E ${t.derrotas}D · nota média **${num(t.nota, 2)}** · ⭐ ${t.mvps}x craque`,
    `⚽ ${pl(t.goals, "gol", "gols")} · 👟 ${t.assists} assist. · 📊 ${num(t.xg, 2)} xG · 💥 ${t.onTarget}/${t.shots} chutes no gol`,
    `🎯 ${t.passesOk}/${t.passes} passes (${num(t.precisao * 100)}%) · 🔑 ${t.keyPasses} decisivos`,
    `🛡️ ${t.tackles} desarmes · ${t.interceptions} interceptações · ${t.blocks} bloqueios`,
    `🏃 ${num(t.km, 1)} km (${num(t.jogos ? t.km / t.jogos : 0, 2)} por jogo) · ⚡ ${t.sprints} arrancadas`,
    `🚨 ${t.fouls} faltas cometidas · ${t.fouled} sofridas · 🚩 ${t.offsides} impedimentos · 🟨 ${t.yellow} · 🟥 ${t.red}`,
  ];
  if (t.jogosGoleiro) {
    linhas.push(`🧤 Goleiro em ${t.jogosGoleiro} jogos · ${t.saves} defesas · ${t.conceded} gols sofridos · 🧱 ${t.semSofrer} sem sofrer`);
  }
  if (t.ownGoals) linhas.push(`😬 ${t.ownGoals} gol${t.ownGoals > 1 ? "s" : ""} contra`);
  return linhas.join("\n");
}

// ---------- Jogadores vistos ----------
// Todos os auths já vistos, com os nicks usados, para o admin vincular
function jogadoresVistos(db) {
  const vistos = new Map();
  for (const m of Object.values(db.partidas)) {
    for (const p of m.players) {
      const v = vistos.get(p.auth) || { auth: p.auth, nicks: new Map(), jogos: 0, ultimo: 0 };
      v.jogos++;
      const t = Date.parse(m.date);
      v.nicks.set(p.name, Math.max(v.nicks.get(p.name) || 0, t));
      if (t > v.ultimo) { v.ultimo = t; v.nick = p.name; }
      vistos.set(p.auth, v);
    }
  }
  return [...vistos.values()].sort((a, b) => b.ultimo - a.ultimo);
}

// Confere se o arquivo é uma súmula válida da sala
function sumulaValida(m) {
  return m && m.v === 1 && typeof m.id === "string" && typeof m.date === "string" && !isNaN(Date.parse(m.date)) &&
    Array.isArray(m.players) && m.players.every((p) => p && typeof p.auth === "string" && typeof p.name === "string");
}

module.exports = {
  PERIODOS, CATEGORIAS, PREMIOS, periodo, chaveDaSemana, somar, ranking, premiacao, ficha,
  jogadoresVistos, sumulaValida, num, pl,
};
