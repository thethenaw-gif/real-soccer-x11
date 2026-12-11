// Texturas do HaxBall (grama, concreto...). Não vêm no pacote: na primeira vez o bot baixa o res.dat
// do próprio site do HaxBall (o mesmo arquivo que o jogo baixa) e guarda as imagens na pasta cache/.
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const dns = require("dns");

// IPv4 primeiro: em muitas redes o IPv6 "existe" mas não conecta, e o Node fica esperando até dar timeout
try { dns.setDefaultResultOrder("ipv4first"); } catch (e) { /* Node antigo */ }

const PASTA = path.join(__dirname, "cache");
const NOMES = ["grass", "concrete", "concrete2", "typing"];
const SITE = "https://www.haxball.com";

// Lê um .zip simples (o res.dat é um zip) e devolve { "images/grass.png": Buffer, ... }
function lerZip(buf) {
  let fim = buf.length - 22;
  while (fim >= 0 && buf.readUInt32LE(fim) !== 0x06054b50) fim--;
  if (fim < 0) throw new Error("res.dat não é um zip");
  const total = buf.readUInt16LE(fim + 10);
  let p = buf.readUInt32LE(fim + 16);
  const arquivos = {};
  for (let i = 0; i < total; i++) {
    const metodo = buf.readUInt16LE(p + 10), tamanho = buf.readUInt32LE(p + 20);
    const nLen = buf.readUInt16LE(p + 28), xLen = buf.readUInt16LE(p + 30), cLen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const nome = buf.toString("utf8", p + 46, p + 46 + nLen);
    const ini = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const dados = buf.subarray(ini, ini + tamanho);
    arquivos[nome] = metodo === 8 ? zlib.inflateRawSync(dados) : Buffer.from(dados);
    p += 46 + nLen + xLen + cLen;
  }
  return arquivos;
}

async function baixarTexto(url) {
  let erro;
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error(`${url} respondeu ${r.status}`);
      return r;
    } catch (e) {
      erro = e;
      await new Promise((ok) => setTimeout(ok, 2000 * tentativa));
    }
  }
  throw erro;
}

// res.dat baixado à mão (pelo navegador), se a internet do Node não chegar no site do HaxBall
function resDatManual() {
  for (const p of [path.join(PASTA, "res.dat"), path.join(__dirname, "res.dat"), path.join(__dirname, "..", "res.dat"),
    path.join(process.cwd(), "res.dat")]) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

// Garante que as imagens estão em cache/ e devolve os caminhos
async function garantirTexturas() {
  const caminhos = Object.fromEntries(NOMES.map((n) => [n, path.join(PASTA, n + ".png")]));
  if (NOMES.every((n) => fs.existsSync(caminhos[n]))) return caminhos;
  fs.mkdirSync(PASTA, { recursive: true });
  let res;
  const manual = resDatManual();
  if (manual) {
    res = fs.readFileSync(manual);
  } else {
    try {
      // A pasta do jogo muda a cada versão do HaxBall: descobre pela página /play
      const pagina = await (await baixarTexto(SITE + "/play")).text();
      const m = pagina.match(/src="([^"]*\/game\.html)"/);
      if (!m) throw new Error("não achei o jogo na página do HaxBall");
      const base = new URL(m[1], SITE + "/play").href.replace(/game\.html$/, "");
      res = Buffer.from(await (await baixarTexto(base + "res.dat")).arrayBuffer());
    } catch (e) {
      throw new Error(
        "Não consegui baixar as texturas do site do HaxBall (" + (e.cause ? e.cause.code || e.cause.message : e.message) + ").\n" +
        "Confira se o firewall/antivírus deixa o Node acessar a internet. Ou baixe à mão: abra no navegador\n" +
        "  https://www.haxball.com/play  >  F12 > Rede (Network) > recarregue e procure \"res.dat\"  (ou o link direto da versão atual:\n" +
        "  https://www.haxball.com/JPDEx8Ti/__cache_static__/g/res.dat )\n" +
        "e salve o arquivo res.dat na pasta bot-discord. Depois rode de novo.");
    }
  }
  const zip = lerZip(res);
  for (const n of NOMES) {
    const img = zip[`images/${n}.png`];
    if (!img) throw new Error(`res.dat sem images/${n}.png`);
    fs.writeFileSync(caminhos[n], img);
  }
  console.log("[clipes] Texturas do HaxBall baixadas para", PASTA);
  return caminhos;
}

module.exports = { garantirTexturas };
