// O servidor de verdade com o Home Assistant de mentira (dev/fake-ha.mjs: a Ana é u-ana, o Beto é u-beto), para os testes:
// ligar(dados) abre os dois numa pasta nova; tela(usuario) é uma tela aberta (pede e ouve os avisos). fechar() no fim.
import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { ROOT, tmpDir } from "./_helpers.mjs";

const abertos = [];
const porta = () =>
  new Promise((ok) => {
    const s = net.createServer();
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => ok(port));
    });
  });

function abrir(arquivo, env, pronto) {
  const limpo = { ...process.env };
  for (const k of ["SUPERVISOR_TOKEN", "NODE_TEST_CONTEXT", "NODE_OPTIONS"]) delete limpo[k];
  const p = spawn(process.execPath, [path.join(ROOT, arquivo)], { cwd: ROOT, env: { ...limpo, ...env }, stdio: ["ignore", "pipe", "pipe"] });
  abertos.push(p);
  return new Promise((ok, falhou) => {
    let saida = "";
    const fim = setTimeout(() => falhou(new Error(`${arquivo} não abriu:\n${saida}`)), 15000);
    const ler = (d) => {
      saida += d;
      if (!pronto.test(saida)) return;
      clearTimeout(fim);
      ok(p);
    };
    p.stdout.on("data", ler);
    p.stderr.on("data", ler);
  });
}

/** Os dados (um objeto) numa pasta nova, ou a pasta de antes (dir): {dir, share, url, tela, para}. */
export async function ligar(dados, { dir = tmpDir("memoria-serv-"), env = {} } = {}) {
  fs.mkdirSync(path.join(dir, "media"), { recursive: true });
  if (dados) fs.writeFileSync(path.join(dir, "memoria.json"), JSON.stringify(dados));
  const [ha, port] = [await porta(), await porta()];
  const share = path.join(dir, "share", "memoria");
  const casaHa = await abrir("dev/fake-ha.mjs", { FAKE_HA_PORT: String(ha), FAKE_HA_TOKEN: "dev", FAKE_MEDIA_DIR: path.join(dir, "media") }, /fake Home Assistant on/);
  const app = await abrir(
    "memoria/rootfs/app/server.js",
    { MEMORIA_DEV: "1", PORT: String(port), HA_WS_URL: `ws://127.0.0.1:${ha}/api/websocket`, HA_REST_URL: `http://127.0.0.1:${ha}/api`, HA_TOKEN: "dev", DATA_DIR: dir, SHARE_DIR: share, MEDIA_DIR: path.join(dir, "media"), ...env },
    /ouvindo na porta/,
  );
  const tela = async (usuario = "") => {
    const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`, usuario ? { headers: { "x-remote-user-id": usuario } } : undefined);
    await new Promise((ok, falhou) => ((ws.onopen = ok), (ws.onerror = falhou)));
    const espera = new Map();
    let n = 0;
    const pede = (tipo, resto = {}) =>
      new Promise((ok, falhou) => {
        espera.set(++n, { ok, falhou });
        ws.send(JSON.stringify({ id: n, type: `memoria/${tipo}`, ...resto }));
      });
    pede.avisos = [];
    ws.onmessage = (m) => {
      const msg = JSON.parse(m.data);
      if (msg.type === "event") pede.avisos.push(msg.event);
      const p = espera.get(msg.id);
      if (msg.type !== "result" || !p) return;
      if (msg.success) p.ok(msg.result);
      else p.falhou(Object.assign(new Error(msg.error.message), { code: msg.error.code }));
    };
    await pede("subscribe");
    // o nome da pessoa só chega com o Home Assistant conectado, que com o computador cheio demora: espera, para o teste não depender da pressa
    for (const fim = Date.now() + 8000; usuario && Date.now() < fim && !(await pede("people")).person; ) await new Promise((r) => setTimeout(r, 25));
    return pede;
  };
  /** Fecha só este servidor (o app grava ao sair) e espera ele acabar. */
  const para = () =>
    new Promise((ok) => {
      casaHa.kill("SIGKILL");
      app.once("exit", ok);
      app.kill("SIGKILL");
    });
  return { dir, share, url: `http://127.0.0.1:${port}`, tela, para };
}

export const fechar = () => abertos.splice(0).forEach((p) => p.kill("SIGKILL"));

/** Espera fn() dar algo (os avisos e as gravações chegam logo depois da resposta). */
export async function ate(fn, ms = 5000) {
  const fim = Date.now() + ms;
  for (;;) {
    const v = fn();
    if (v) return v;
    if (Date.now() > fim) throw new Error("não chegou a tempo");
    await new Promise((ok) => setTimeout(ok, 25));
  }
}
