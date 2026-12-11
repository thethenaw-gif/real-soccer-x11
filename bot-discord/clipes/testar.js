// Teste na VPS, sem Discord: faz os GIFs de uma rec do seu computador.
//   npm run testar-gif -- caminho/da/partida.hbr2 [caminho/do/lances.json]
// Os GIFs ficam na pasta gifs-teste/.
const fs = require("fs");
const path = require("path");
const { gerarClipes } = require("./gerar");

(async () => {
  const [rec, arqLances] = process.argv.slice(2);
  if (!rec) return console.log("Uso: npm run testar-gif -- partida.hbr2 [lances.json]");
  const config = fs.existsSync(path.join(__dirname, "..", "config.json"))
    ? JSON.parse(fs.readFileSync(path.join(__dirname, "..", "config.json"), "utf8")).gifs || {} : {};
  const lances = arqLances ? JSON.parse(fs.readFileSync(arqLances, "utf8")) : null;
  const inicio = Date.now();
  const r = await gerarClipes(new Uint8Array(fs.readFileSync(rec)), lances, config);
  const saida = path.join(process.cwd(), "gifs-teste");
  fs.mkdirSync(saida, { recursive: true });
  r.clipes.forEach((c, i) => {
    const nome = `${i + 1}-${c.tipo}`;
    if (c.gif) fs.copyFileSync(c.gif, path.join(saida, nome + ".gif"));
    if (c.video) fs.copyFileSync(c.video, path.join(saida, nome + ".mp4"));
    const mb = (arq) => (fs.statSync(arq).size / 1048576).toFixed(1) + " MB";
    const q = [c.qualidade ? `GIF ${c.qualidade.largura}px, ${c.qualidade.fps} fps, ${mb(c.gif)}` : "",
      c.video ? `MP4 ${c.qualidadeVideo ? c.qualidadeVideo.altura + "p, " : ""}${mb(c.video)}` : ""].filter(Boolean).join(" | ");
    console.log(`${nome}: ${c.erro || c.aviso || "ok"} ${q}`);
  });
  fs.rmSync(r.pasta, { recursive: true, force: true });
  console.log(`${r.clipes.length} lance(s) em ${Math.round((Date.now() - inicio) / 1000)} s. Arquivos em ${saida}`);
})().catch((e) => { console.error(e); process.exit(1); });
