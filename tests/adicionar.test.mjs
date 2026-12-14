// 1.74.0 («Adicionar pelo CorrerIA»; o dono: "não queria escrever as telas do zero no correria para inserir, ele deveria
// abrir a tela do próprio app"): o servidor de verdade, com o Home Assistant simulado. Com a opção CorrerIA ligada, o
// share/memoria/correria.json leva a tela (o X-Ingress-Path que o ingress manda a cada pedido da tela, guardado em
// /data/tela.txt) e os novos (o que o + daqui cria, só o que está ligado); a página abre dentro de um quadro (nada de
// X-Frame-Options) e o <tela>/?novo=<tipo>&janela=1 é a página do app. Uma casa inventada.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { casa } from "./fixtures/casa.mjs";
import { tmpDir } from "./_helpers.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const procs = [];
let base = "";
let dir = "";

const freePort = () =>
  new Promise((resolve) => {
    const s = net.createServer();
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });

function start(file, env, ready) {
  const p = spawn(process.execPath, [file], { cwd: ROOT, env: { ...process.env, ...env }, stdio: ["ignore", "pipe", "pipe"] });
  procs.push(p);
  return new Promise((resolve, reject) => {
    let out = "";
    const timer = setTimeout(() => reject(new Error(`${file} did not start: ${out}`)), 8000);
    const on = (d) => {
      out += d;
      if (ready.test(out)) {
        clearTimeout(timer);
        resolve();
      }
    };
    p.stdout.on("data", on);
    p.stderr.on("data", on);
  });
}

before(async () => {
  dir = tmpDir("memoria-adicionar-");
  fs.mkdirSync(path.join(dir, "media"));
  fs.writeFileSync(path.join(dir, "memoria.json"), JSON.stringify(casa(Date.now())));
  const haPort = await freePort();
  const port = await freePort();
  await start("dev/fake-ha.mjs", { FAKE_HA_PORT: String(haPort), FAKE_MEDIA_DIR: path.join(dir, "media") }, /fake Home Assistant/);
  await start(
    "memoria/rootfs/app/server.js",
    {
      MEMORIA_DEV: "1",
      PORT: String(port),
      HA_WS_URL: `ws://127.0.0.1:${haPort}/api/websocket`,
      HA_REST_URL: `http://127.0.0.1:${haPort}/api`,
      HA_TOKEN: "dev",
      DATA_DIR: dir,
      MEDIA_DIR: path.join(dir, "media"),
      SHARE_DIR: path.join(dir, "share"),
    },
    /ouvindo na porta/,
  );
  base = `http://127.0.0.1:${port}`;
});

after(() => {
  for (const p of procs) p.kill();
});

/** Uma tela do app (o WebSocket; headers: os que o ingress manda). */
async function screen(headers = null) {
  const url = `${base.replace("http", "ws")}/ws`;
  const ws = headers ? new WebSocket(url, { headers }) : new WebSocket(url);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let next = 1;
  const pending = new Map();
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.success) resolve(msg.result);
      else reject(new Error(msg.error.message));
    }
  };
  const call = (type, payload = {}) =>
    new Promise((resolve, reject) => {
      const id = next++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, type, ...payload }));
    });
  return { ws, call };
}

const FILE = () => path.join(dir, "share", "correria.json");
const TELA = () => path.join(dir, "tela.txt");
const ler = () => JSON.parse(fs.readFileSync(FILE(), "utf8"));
const mode = (f) => fs.statSync(f).mode & 0o777;
const windows = process.platform === "win32"; // o Windows não guarda o 600
const TOKEN = "/api/hassio_ingress/AnaToken_123-abc";
const OUTRO = "/api/hassio_ingress/BetoToken-456";
const NOVOS = [
  { tipo: "folha", nome: "Folha", ic: "notebook-text" },
  { tipo: "bloco", nome: "Bloco", ic: "notebook" },
  { tipo: "categoria", nome: "Categoria", ic: "tag" },
];
const waitFor = async (fn, ms = 2000) => {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (fn()) return true;
    await new Promise((r) => setTimeout(r, 20));
  }
  return false;
};

test("o correria.json: os novos com a opção ligada, a tela depois do primeiro pedido da tela, e só com ela ligada", async () => {
  const a = await screen();
  assert.equal(fs.existsSync(FILE()), false, "desligado de início: sem arquivo");
  // um pedido da tela antes de ligar: a tela fica guardada (o arquivo do CorrerIA não aparece)
  let res = await fetch(`${base}/`, { headers: { "x-ingress-path": TOKEN } });
  assert.equal(res.status, 200);
  assert.equal(fs.readFileSync(TELA(), "utf8"), TOKEN);
  if (!windows) assert.equal(mode(TELA()), 0o600);
  assert.equal(fs.existsSync(FILE()), false, "desligado, nada no share");

  await a.call("memoria/settings/save", { app: { correria: true } });
  let j = ler();
  assert.deepEqual(Object.keys(j), ["app", "nome", "assunto", "url", "ip_url", "tela", "novos", "recursos", "chave", "versao", "ferramentas", "gravado_em"]);
  assert.equal(j.tela, TOKEN);
  assert.deepEqual(j.novos, NOVOS, "a folha, o bloco e a categoria, na ordem do +");

  // o mesmo endereço de novo (a cada pedido da tela): o arquivo não é gravado de novo
  const antes = fs.statSync(FILE()).mtimeMs;
  await new Promise((r) => setTimeout(r, 30));
  res = await fetch(`${base}/memoria.js`, { headers: { "x-ingress-path": TOKEN } });
  assert.equal(res.status, 200);
  await res.arrayBuffer();
  assert.equal(fs.statSync(FILE()).mtimeMs, antes);
  // um cabeçalho que não é o do ingress, ou nenhum: nada muda
  for (const h of [{ "x-ingress-path": "/outro/lugar" }, { "x-ingress-path": "/api/hassio_ingress/a b" }, {}]) {
    await (await fetch(`${base}/`, { headers: h })).text();
  }
  assert.equal(ler().tela, TOKEN);
  assert.equal(fs.readFileSync(TELA(), "utf8"), TOKEN);

  // outro endereço (o token do ingress muda depois de reiniciar o Home Assistant), pela WebSocket da tela: gravado de novo
  const b = await screen({ "x-ingress-path": OUTRO });
  assert.ok(await waitFor(() => fs.existsSync(FILE()) && ler().tela === OUTRO), "a tela nova no correria.json");
  assert.equal(fs.readFileSync(TELA(), "utf8"), OUTRO);

  // desligado: o arquivo sai, a tela guardada fica; ligado de novo, volta com ela
  await a.call("memoria/settings/save", { app: { correria: null } });
  assert.equal(fs.existsSync(FILE()), false);
  assert.equal(fs.readFileSync(TELA(), "utf8"), OUTRO);
  await a.call("memoria/settings/save", { app: { correria: true } });
  assert.equal(ler().tela, OUTRO);
  a.ws.close();
  b.ws.close();
});

test("1.98.0: o integracao.json leva a tela só com Usar equipamentos (a Nova folha da ficha do InventarIA)", async () => {
  const INT = path.join(dir, "share", "integracao.json");
  const lerInt = () => JSON.parse(fs.readFileSync(INT, "utf8"));
  const a = await screen();
  await (await fetch(`${base}/`, { headers: { "x-ingress-path": TOKEN } })).text();
  assert.ok(await waitFor(() => fs.existsSync(INT)), "o integracao.json existe sempre");
  assert.equal(lerInt().tela, undefined, "sem os equipamentos, sem a tela");
  await a.call("memoria/settings/save", { app: { equips_on: true } });
  assert.ok(await waitFor(() => lerInt().tela === TOKEN), "com os equipamentos, a tela");
  assert.ok(lerInt().anotacoes, "e a rota das anotações");
  // a tela muda (o ingress mudou): o integracao.json é gravado de novo
  await (await fetch(`${base}/`, { headers: { "x-ingress-path": OUTRO } })).text();
  assert.ok(await waitFor(() => lerInt().tela === OUTRO), "a tela nova no integracao.json");
  await a.call("memoria/settings/save", { app: { equips_on: null } });
  assert.ok(await waitFor(() => lerInt().tela === undefined && !lerInt().anotacoes), "desligados, sem a tela e sem as anotações");
  a.ws.close();
});

test("os novos: sem as categorias (Opções › Usar categorias desligado), sem a Categoria; ligadas de novo, ela volta", async () => {
  const a = await screen();
  await a.call("memoria/settings/save", { app: { correria: true } });
  assert.deepEqual(ler().novos.map((n) => n.tipo), ["folha", "bloco", "categoria"]);
  await a.call("memoria/settings/save", { app: { cats_off: true } });
  assert.deepEqual(ler().novos, NOVOS.slice(0, 2), "o correria.json é gravado de novo na hora");
  await a.call("memoria/settings/save", { app: { cats_off: null } });
  assert.deepEqual(ler().novos, NOVOS);
  await a.call("memoria/settings/save", { app: { correria: null } });
  a.ws.close();
});

test("a página abre dentro de um quadro, e o ?novo=<tipo>&janela=1 é a página do app", async () => {
  for (const q of ["/", "/?novo=folha&janela=1", "/?novo=categoria&janela=1"]) {
    const res = await fetch(`${base}${q}`, { headers: { "x-ingress-path": OUTRO } });
    const body = await res.text();
    assert.equal(res.status, 200, q);
    assert.equal(res.headers.get("x-frame-options"), null, `${q}: nada de X-Frame-Options`);
    assert.match(String(res.headers.get("content-security-policy") || ""), /frame-ancestors 'self'/, q);
    assert.match(body, /<script src="\.\/memoria\.js"><\/script>/, `${q}: a página do app`);
  }
});
