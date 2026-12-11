# Bots de teste

Bots que entram na sala e jogam sozinhos. Servem para testar a sala com os times cheios.
Rode por pouco tempo e tire os bots quando terminar.

## Como usar

É preciso ter o Node.js instalado (https://nodejs.org, versão LTS). Nesta pasta, rode:

```bash
npm install
```

```bash
node bots.js https://www.haxball.com/play?c=CODIGO_DA_SALA senha 20
```

O comando recebe o link da sala, a senha (use `-` se a sala não tiver senha) e a quantidade de bots,
até 24. Para tirar todos os bots, aperte **Ctrl+C**.

## Como eles se comportam

- Entram um a cada 4 s, como espectadores. Quem não conseguir entrar tenta de novo até 4 vezes. Arraste os bots para os times.
- O primeiro bot de cada time digita `!gk` e vira goleiro.
- Em cada time, os 2 mais perto da bola vão nela e chutam para o gol. Os outros mantêm uma formação 4-4-2.
- Na disputa de pênaltis, o bot sozinho no campo adversário é o cobrador.

Se alguns bots caírem ou nem entrarem, pode ser limite de conexões do mesmo IP no Haxball.
Nesse caso, use menos bots.

Durante os testes, deixe as estatísticas sem webhook, para as partidas com bots não irem para o ranking do Discord.
