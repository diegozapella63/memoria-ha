// The server of the MemorIA with the Home Assistant simulated (dev/fake-ha.mjs): the categories over the WebSocket
// (every screen hears the change), Mais › Relatório as a page and as a PDF and the tools of the CorrerIA
// (/api/integracao/ferramentas, with the key of share/memoria/correria.json). An invented house.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { casa } from "./fixtures/casa.mjs";
import { tmpDir } from "./_helpers.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const procs = [];
let base = "";
let dir = "";
let haBase = ""; // o Home Assistant de mentira (os estados postos pela API: os sensores)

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
  dir = tmpDir("memoria-srv-");
  fs.mkdirSync(path.join(dir, "media"));
  fs.writeFileSync(path.join(dir, "memoria.json"), JSON.stringify(casa(Date.now())));
  // 1.113.0: a CronologIA ao lado (a pasta da casa é a de cima do SHARE_DIR), com as pessoas e os pets e a cor de cada um
  fs.mkdirSync(path.join(dir, "cronologia"));
  fs.writeFileSync(path.join(dir, "cronologia", "integracao.json"), JSON.stringify({ app: "cronologia", versao: "1.213.0", pessoas: [{ nome: "Ana", pet: false, cor: "rosa" }, { nome: "Rex", pet: true, cor: "ouro" }] }));
  const haPort = await freePort();
  haBase = `http://127.0.0.1:${haPort}`;
  const port = await freePort();
  await start("dev/fake-ha.mjs", { FAKE_HA_PORT: String(haPort), FAKE_MEDIA_DIR: path.join(dir, "media"), FAKE_STT_TEXT: "Comprar pão e regar as plantas" }, /fake Home Assistant/);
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
      // the Home Assistant user of the screens (the fake Home Assistant has Ana, u-ana, and Beto, u-beto)
      MEMORIA_DEV_USER_ID: "u-ana",
      MEMORIA_NB_OLHAR_MS: "100", // 1.106.0: o estado.json do CorrerIA (o Gemini Notebook), olhado logo
      MEMORIA_SENSORES_MS: "300", // 1.109.0: o Home Assistant que reiniciou é visto logo (SE-VA2)
    },
    /ouvindo na porta/,
  );
  base = `http://127.0.0.1:${port}`;
});

after(() => {
  for (const p of procs) p.kill();
});

/** A screen of the app: the WebSocket of the MemorIA (headers: as the ingress of Home Assistant sends them). */
async function screen(headers = null) {
  const ws = headers ? new WebSocket(`${base.replace("http", "ws")}/ws`, { headers }) : new WebSocket(`${base.replace("http", "ws")}/ws`);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let next = 1;
  const pending = new Map();
  const events = [];
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.type === "event") events.push(msg.event);
    else if (pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.success) resolve(msg.result);
      else reject(Object.assign(new Error(msg.error.message), { code: msg.error.code }));
    }
  };
  const call = (type, payload = {}) =>
    new Promise((resolve, reject) => {
      const id = next++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, type, ...payload }));
    });
  return { ws, call, events };
}

const waitFor = async (fn, ms = 2000) => {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (fn()) return true;
    await new Promise((r) => setTimeout(r, 20));
  }
  return false;
};

test("categories over the WebSocket: the other screens hear them", async () => {
  const a = await screen();
  const b = await screen();
  const boot = await a.call("memoria/bootstrap");
  assert.equal(boot.version, fs.readFileSync(path.join(ROOT, "memoria/config.yaml"), "utf8").match(/version: "([\d.]+)"/)[1]);
  assert.deepEqual(boot.data.categories.map((c) => c.name), ["Casa", "Estudos"]);
  if (!/^[a-z0-9]+-memoria$/.test(os.hostname())) assert.equal(boot.atalho, null, "Atalho no celular: no path outside Home Assistant");
  await b.call("memoria/subscribe");
  const cat = await a.call("memoria/category/save", { category: { name: "Saúde", color: "rosa" } });
  assert.equal(cat.name, "Saúde");
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "category" && e.category.id === cat.id)));
  await assert.rejects(a.call("memoria/category/save", { category: { name: "saude" } }), /Já existe/);
  const block = await a.call("memoria/block/save", { block: { id: "ideias00001", category: cat.id } });
  assert.equal(block.category, cat.id);
  await assert.rejects(a.call("memoria/block/save", { block: { id: "ideias00001", category: "naoexiste1" } }), /categoria não existe/);
  // 1.100.0: em algum bloco, o apagar deixa inativa (o evento category); sem bloco, sai de vez
  const ina = await a.call("memoria/category/delete", { category_id: cat.id });
  assert.equal(ina.inativa, true);
  assert.equal(ina.category.inactive, true);
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "category" && e.category.id === cat.id && e.category.inactive === true)));
  assert.equal((await a.call("memoria/category/save", { category: { id: cat.id, inactive: false } })).inactive, undefined);
  await a.call("memoria/block/save", { block: { id: "ideias00001", category: "" } });
  const del = await a.call("memoria/category/delete", { category_id: cat.id });
  assert.deepEqual(del.blocks, []);
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "category_deleted" && e.id === cat.id && e.blocks.length === 0)));
  a.ws.close();
  b.ws.close();
});

test("Mais › Relatório: the page and the PDF", async () => {
  let res = await fetch(`${base}/relatorio?categoria=catcasa0001&tema=escuro&cor=%234ED3A6`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /text\/html/);
  const page = await res.text();
  assert.match(page, /data-theme="dark"/);
  assert.match(page, /Casa · 2 blocos · 3 folhas/);
  assert.match(page, /--a:#4ED3A6/);
  res = await fetch(`${base}/relatorio.pdf?bloco=mercado0001&cor=%234ED3A6`);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "application/pdf");
  assert.match(res.headers.get("content-disposition"), /attachment; filename="anotacoes-mercado-\d{4}-\d{2}-\d{2}\.pdf"/);
  const pdf = Buffer.from(await res.arrayBuffer());
  assert.equal(pdf.subarray(0, 8).toString("latin1"), "%PDF-1.4");
  res = await fetch(`${base}/selectsheet.js`);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Caixas de seleção no visual do app/);
  // 1.36.0: the background and the cards of the Home Assistant theme, on the report page too
  res = await fetch(`${base}/hatema.js`);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /__haTema/);
  res = await fetch(`${base}/relatorio`, { method: "POST" });
  assert.equal(res.status, 404);
  // 1.41.0: the emojis in the PDF: the page asks for the pictures it lacks, the screen sends them, the PDF has them
  const ws = await screen();
  const nova = await ws.call("memoria/page/save", { page: { block: "mercado0001", text: "Compras ☕\n👉 pão" } });
  let pg2 = await (await fetch(`${base}/relatorio?bloco=mercado0001`)).text();
  assert.match(pg2, /<script>\(function\(\)\{var f=\[[^\]]*"☕"[^\]]*\]/, "the page draws the ones the server has not");
  let semFig = Buffer.from(await (await fetch(`${base}/relatorio.pdf?bloco=mercado0001`)).arrayBuffer()).toString("latin1");
  assert.doesNotMatch(semFig, /XObject/);
  const fig = Buffer.alloc(48 * 48 * 4, 150).toString("base64");
  res = await fetch(`${base}/relatorio/emojis`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ glifos: { "☕": fig, "👉": fig, "x": fig } }) });
  assert.deepEqual([res.status, await res.json()], [200, { guardados: 2 }]);
  res = await fetch(`${base}/relatorio/emojis`, { method: "POST", body: "{torto" });
  assert.equal(res.status, 400);
  const comFig = Buffer.from(await (await fetch(`${base}/relatorio.pdf?bloco=mercado0001`)).arrayBuffer()).toString("latin1");
  assert.match(comFig, /\/XObject << \/Im1 \d+ 0 R \/Im2 \d+ 0 R >>/, "the PDF with the pictures");
  pg2 = await (await fetch(`${base}/relatorio?bloco=mercado0001`)).text();
  assert.doesNotMatch(pg2, /relatorio\/emojis/, "nothing left to draw");
  await ws.call("memoria/page/delete", { page_id: nova.id });
  ws.ws.close();
});

test("Falar: the speech-to-text of Home Assistant", async () => {
  const a = await screen();
  const st = await a.call("memoria/voice/status");
  assert.equal(st.ready, true);
  assert.equal(st.engine, "stt.home_assistant_cloud");
  assert.equal(st.language, "pt-BR");
  assert.deepEqual(st.options.map((o) => o.id).sort(), ["stt.faster_whisper", "stt.home_assistant_cloud"]);
  // the engine chosen in the app, with its language
  await a.call("memoria/settings/save", { app: { voice_engine: "stt.faster_whisper" } });
  const st2 = await a.call("memoria/voice/status", { fresh: true });
  assert.equal(st2.engine, "stt.faster_whisper");
  assert.equal(st2.language, "pt");
  const pcm = Buffer.alloc(16000 * 2); // one second
  let res = await fetch(`${base}/api/voice`, { method: "POST", headers: { "content-type": "application/octet-stream" }, body: pcm });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).text, "Comprar pão e regar as plantas");
  res = await fetch(`${base}/api/voice`, { method: "POST", body: Buffer.alloc(100) });
  assert.equal(res.status, 409);
  assert.match((await res.json()).error, /Não ouvi nada/);
  await a.call("memoria/settings/save", { app: { voice_engine: null } });
  a.ws.close();
});

test("Conversa: the answer and the actions, checked against the blocks", async () => {
  const a = await screen();
  const context = {
    tela: "Agora",
    blocos: [{ id: "mercado0001", nome: "Mercado", aberto: true, total: 2, folhas: [{ n: 1, titulo: "Lista da semana", texto: "Lista da semana" }, { n: 2, titulo: "Churrasco do Beto", texto: "Churrasco do Beto" }] }],
  };
  let out = await a.call("memoria/ai/chat", { messages: [{ role: "user", text: "crie uma folha no Mercado com Feira; banana; maçã" }], context });
  assert.equal(out.reply, "Posso criar uma folha em Mercado.");
  assert.deepEqual(out.actions, [{ tipo: "criar", bloco: "mercado0001", nome: "Mercado", texto: "Feira\nbanana\nmaçã" }]);
  assert.equal(out.provider, "Google AI Task");
  out = await a.call("memoria/ai/chat", { messages: [{ role: "user", text: "acrescente pão de alho na folha 2 do Mercado" }], context });
  assert.deepEqual(out.actions, [{ tipo: "acrescentar", bloco: "mercado0001", nome: "Mercado", folha: 2, titulo: "Churrasco do Beto", texto: "pão de alho" }]);
  out = await a.call("memoria/ai/chat", { messages: [{ role: "user", text: "o que tem aqui?" }], context });
  assert.match(out.reply, /tela: Agora/);
  assert.deepEqual(out.actions, []);
  await assert.rejects(a.call("memoria/ai/chat", { messages: [], context }), /Escreva alguma coisa/);
  a.ws.close();
});

test("1.26.0: the clip of the Conversa: photos or a PDF with the last message (POST /api/chat), removed after; counted", async () => {
  const a = await screen();
  const before = await a.call("memoria/usage");
  const jpg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 4]).toString("base64");
  const chat = async (body) => {
    const res = await fetch(`${base}/api/chat`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    return { status: res.status, body: await res.json() };
  };
  const one = await chat({ messages: [{ role: "user", text: "passa a limpo" }], context: {}, files: [{ data: jpg, mime: "image/jpeg", nome: "anotacao.jpg" }] });
  assert.equal(one.status, 200, JSON.stringify(one.body));
  assert.equal(one.body.reply, "Li o arquivo (image/jpeg).");
  const pdf = await chat({ messages: [{ role: "user", text: "", anexos: ["ata.pdf"] }], context: {}, files: [{ data: Buffer.from("%PDF-1.4 x").toString("base64"), mime: "application/pdf", nome: "ata.pdf" }] });
  assert.equal(pdf.body.reply, "Li o arquivo (application/pdf).", "only the file, no text");
  assert.deepEqual(fs.readdirSync(path.join(dir, "media", "memoria", "ia-temp")), [], "the files are removed after");
  const bad = await chat({ messages: [{ role: "user", text: "oi" }], context: {}, files: [{ data: "eA==", mime: "text/plain" }] });
  assert.deepEqual([bad.status, bad.body.code], [400, "invalid_format"]);
  const u = await a.call("memoria/usage");
  assert.equal(u.hoje.tipos.conversa, (before.hoje.tipos.conversa || 0) + 2, "each one counted as conversa");
  assert.equal(u.hoje.imagens, (before.hoje.imagens || 0) + 2);
  // the PDF in the reading (Escolher fotos ou PDF)
  const res = await fetch(`${base}/api/extract`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ images: [{ data: Buffer.from("%PDF-1.4 y").toString("base64"), mime: "application/pdf" }] }) });
  assert.equal(res.status, 200);
  // revisão: no Ler com IA, um arquivo que não é foto nem PDF é 400 (o que diz o que vale), como na Conversa, e não 502;
  // nem conta no Uso da IA
  const antes = (await a.call("memoria/usage")).hoje.chamadas;
  const errado = await fetch(`${base}/api/extract`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ images: [{ data: "eA==", mime: "text/plain" }] }) });
  assert.equal(errado.status, 400);
  assert.deepEqual(await errado.json(), { error: "Um dos arquivos não abriu. Use uma foto (JPG ou PNG) ou um PDF, até 15 MB.", code: "invalid_format" });
  assert.equal((await a.call("memoria/usage")).hoje.chamadas, antes);
  a.ws.close();
});

test("1.17.0: Uso da IA counts the calls to the AI (the conversation and the reading), not the ones refused", async () => {
  const a = await screen();
  const before = await a.call("memoria/usage");
  await a.call("memoria/ai/chat", { messages: [{ role: "user", text: "oi" }], context: {} });
  await assert.rejects(a.call("memoria/ai/chat", { messages: [], context: {} }), /Escreva alguma coisa/);
  const res = await fetch(`${base}/api/extract`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: "Reunião sexta 10h" }) });
  assert.equal(res.status, 200);
  // 1.119.0: a mensagem grande demais nem vai: a tela fica com ela como veio, e não conta como uso
  const grande = await fetch(`${base}/api/extract`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: "Reunião sexta 10h\n".repeat(2000) }) });
  assert.deepEqual([grande.status, await grande.json()], [413, { error: "Mensagem grande demais para a IA. Ela fica como veio.", code: "grande" }]);
  const u = await a.call("memoria/usage");
  assert.equal(u.hoje.chamadas, before.hoje.chamadas + 2);
  assert.equal(u.hoje.tipos.conversa, (before.hoje.tipos.conversa || 0) + 1);
  assert.equal(u.hoje.tipos.mensagem, (before.hoje.tipos.mensagem || 0) + 1);
  assert.deepEqual(u.ultimas.slice(0, 2).map((c) => [c.tipo, c.resultado]), [["mensagem", "ok"], ["conversa", "ok"]]);
  assert.ok(u.hoje.tokens > 0);
  assert.equal(u.sensor, "sensor.memoria_ia_hoje");
  // 1.23.0: one switch, Criar sensores (on from the start), for MemorIA agora and Chamadas de IA hoje
  assert.equal(u.sensor_on, true);
  // revisão: desligado, os dois sensores saem do Home Assistant (antes, o sensor.memoria_agora ficava lá); ligado, voltam
  const estado = async (id) => (await fetch(`${haBase}/api/states/${id}`, { headers: { authorization: "Bearer dev" } })).status;
  const espera = async (id, status) => {
    for (let i = 0; i < 150; i++) {
      if ((await estado(id)) === status) return true;
      await new Promise((r) => setTimeout(r, 20));
    }
    return false;
  };
  assert.ok(await espera("sensor.memoria_agora", 200), "publicado ao ligar");
  assert.ok(await espera("sensor.memoria_ia_hoje", 200));
  // 1.109.0 (sensores.md, o dono: «pode seguir em todas sim»): o próximo e os dias sem escrever vão junto
  assert.ok(await espera("sensor.memoria_proximo", 200), "sensor.memoria_proximo");
  assert.ok(await espera("sensor.memoria_dias_sem_escrever", 200), "sensor.memoria_dias_sem_escrever");
  // SE-VA2: o Home Assistant reiniciou e esqueceu todos; a volta seguinte manda todos de novo
  for (const id of ["sensor.memoria_agora", "sensor.memoria_proximo", "sensor.memoria_dias_sem_escrever", "sensor.memoria_ia_hoje"]) {
    await fetch(`${haBase}/api/states/${id}`, { method: "DELETE", headers: { authorization: "Bearer dev" } });
  }
  assert.equal(await estado("sensor.memoria_agora"), 404, "apagados no Home Assistant");
  for (const id of ["sensor.memoria_agora", "sensor.memoria_proximo", "sensor.memoria_dias_sem_escrever", "sensor.memoria_ia_hoje"]) assert.ok(await espera(id, 200), `${id} de volta sozinho`);
  await a.call("memoria/settings/save", { app: { sensor: false } });
  assert.equal((await a.call("memoria/usage")).sensor_on, false);
  assert.ok(await espera("sensor.memoria_agora", 404), "sensor.memoria_agora saiu");
  assert.ok(await espera("sensor.memoria_ia_hoje", 404), "sensor.memoria_ia_hoje saiu");
  assert.ok(await espera("sensor.memoria_proximo", 404), "sensor.memoria_proximo saiu");
  assert.ok(await espera("sensor.memoria_dias_sem_escrever", 404), "sensor.memoria_dias_sem_escrever saiu");
  await a.call("memoria/settings/save", { app: { sensor: true } });
  assert.equal((await a.call("memoria/usage")).sensor_on, true);
  assert.ok(await espera("sensor.memoria_agora", 200), "de volta, sem esperar os 10 minutos");
  assert.ok(await espera("sensor.memoria_ia_hoje", 200));
  a.ws.close();
});

test("revisão: Marcar no Agora: a tela manda a linha que mudou, e a marca posta no meio (a ferramenta, outra tela) fica", async () => {
  const a = await screen();
  const b = await screen();
  await b.call("memoria/subscribe");
  const d = new Date();
  const at = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}T09:00`;
  // o conjunto inteiro (uma tela de antes) continua valendo
  assert.deepEqual(await a.call("memoria/marks/save", { page_id: "pg000000002", at, lines: ["Carvão"] }), { at, lines: ["Carvão"] });
  assert.deepEqual(await b.call("memoria/marks/save", { page_id: "pg000000002", at, line: "Sal grosso", marked: true }), { at, lines: ["Carvão", "Sal grosso"] });
  assert.deepEqual(await a.call("memoria/marks/save", { page_id: "pg000000002", at, line: "Carvão", marked: false }), { at, lines: ["Sal grosso"] });
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "marks" && e.id === "pg000000002" && e.marks && e.marks.lines.join() === "Sal grosso")));
  assert.equal(await a.call("memoria/marks/save", { page_id: "pg000000002", at, line: "Sal grosso", marked: false }), null);
  await assert.rejects(a.call("memoria/marks/save", { page_id: "pg000000002", at, line: 7 }), /linha inválida/);
  a.ws.close();
  b.ws.close();
});

test("1.119.0: marcar uma caixa manda só a linha, duas pessoas na mesma folha se juntam, e o Desfazer do bloco traz tudo", async () => {
  const a = await screen();
  const b = await screen();
  await b.call("memoria/subscribe");
  const bloco = await a.call("memoria/block/save", { block: { name: "Festa da Ana" } });
  const p = await a.call("memoria/page/save", { page: { block: bloco.id, text: "Festa\n☐ Bolo\n☐ Velas" } });
  const [x, y] = await Promise.all([
    a.call("memoria/page/check", { page_id: p.id, n: 1, text: "Bolo", done: true }),
    b.call("memoria/page/check", { page_id: p.id, n: 2, text: "Velas" }),
  ]);
  assert.ok([x.text, y.text].includes("Festa\n☑ Bolo\n☑ Velas"));
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "page" && e.page.id === p.id && e.page.text === "Festa\n☑ Bolo\n☑ Velas")));
  await assert.rejects(a.call("memoria/page/check", { page_id: p.id, n: 1, text: "Torta", done: true }), (e) => /Esta linha mudou em outro aparelho/.test(e.message));
  // o Beto parte do texto de antes das caixas
  const junto = await b.call("memoria/page/save", { page: { id: p.id, text: "Festa\n☐ Bolo\n☐ Velas\n☐ Balões", base: p.updated, antes: p.text } });
  assert.equal(junto.text, "Festa\n☑ Bolo\n☑ Velas\n☐ Balões");
  assert.deepEqual((await a.call("memoria/block/delete", { block_id: bloco.id })).pages, [p.id]);
  const volta = await a.call("memoria/block/restore", { block_id: bloco.id });
  assert.deepEqual([volta.block.name, volta.pages.map((q) => q.text)], ["Festa da Ana", [junto.text]]);
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "block_restored" && e.block.id === bloco.id && e.pages.length === 1)));
  await assert.rejects(a.call("memoria/block/restore", { block_id: bloco.id }), /Não dá mais para trazer de volta/);
  await a.call("memoria/block/delete", { block_id: bloco.id });
  a.ws.close();
  b.ws.close();
});

test("Usar IA off: no reading, no Falar, no Conversa", async () => {
  const a = await screen();
  await a.call("memoria/settings/save", { app: { ai_off: true } });
  // 1.53.1 (o dono: "se o usar IA tá desativado não faz sentido esse sensor de IA"): no sensor of the AI
  assert.equal((await a.call("memoria/usage")).sensor_on, false);
  await assert.rejects(a.call("memoria/ai/chat", { messages: [{ role: "user", text: "oi" }], context: {} }), /A IA está desligada/);
  let res = await fetch(`${base}/api/voice`, { method: "POST", body: Buffer.alloc(32000) });
  assert.equal(res.status, 409);
  assert.match((await res.json()).error, /A IA está desligada/);
  res = await fetch(`${base}/api/extract`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: "oi" }) });
  assert.equal(res.status, 409);
  assert.equal((await res.json()).code, "ai_off");
  await a.call("memoria/settings/save", { app: { ai_off: null } });
  const out = await a.call("memoria/ai/chat", { messages: [{ role: "user", text: "oi" }], context: {} });
  assert.match(out.reply, /Resposta de teste/);
  a.ws.close();
});

test("CorrerIA: the key turns the file and the tools on and off; every screen hears what they change", async () => {
  const shareFile = path.join(dir, "share", "correria.json");
  const tools = (key, init = {}) => fetch(`${base}/api/integracao/ferramentas`, { ...init, headers: { authorization: `Bearer ${key}`, "x-app": "CorrerIA", "content-type": "application/json", ...(init.headers || {}) } });
  const call = (key, nome, argumentos = {}) => tools(key, { method: "POST", body: JSON.stringify({ nome, argumentos, pessoa: { id: "person.ana", nome: "Ana" }, cliente: "Claude" }) });
  // off (the default): no file, 401
  assert.equal(fs.existsSync(shareFile), false);
  let res = await tools("qualquer");
  assert.equal(res.status, 401);
  assert.match((await res.json()).erro, /CorrerIA desligado/);

  const a = await screen();
  const b = await screen();
  await b.call("memoria/subscribe");
  await a.call("memoria/settings/save", { app: { correria: true } });
  assert.ok(fs.existsSync(shareFile));
  if (process.platform !== "win32") assert.equal(fs.statSync(shareFile).mode & 0o777, 0o600);
  const info = JSON.parse(fs.readFileSync(shareFile, "utf8"));
  const version = fs.readFileSync(path.join(ROOT, "memoria/config.yaml"), "utf8").match(/version: "([\d.]+)"/)[1];
  // 1.74.0: e os novos («Adicionar pelo CorrerIA»; a tela só depois de um pedido da tela pelo ingress: tests/adicionar.test.mjs)
  // 1.105.0: e o recursos (o que está ligado aqui, com os ids da família)
  assert.deepEqual(Object.keys(info).sort(), ["app", "assunto", "chave", "ferramentas", "gravado_em", "ip_url", "nome", "novos", "recursos", "url", "versao"]);
  assert.deepEqual(info.recursos, { categorias: true, comodos: false, equipamentos: false, bens: false, ia: true, notebook: false, compras: false, cardapio: false });
  assert.equal(info.app, "memoria");
  assert.equal(info.nome, "MemorIA");
  assert.equal(info.versao, version);
  assert.equal(info.ferramentas, "/api/integracao/ferramentas");
  assert.match(info.url, /^http:\/\/[^/]+:\d+$/);
  assert.match(info.gravado_em, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/);
  assert.ok(info.chave.length >= 32);
  const keyFile = path.join(dir, "correria.key");
  assert.equal(fs.readFileSync(keyFile, "utf8").trim(), info.chave);
  if (process.platform !== "win32") assert.equal(fs.statSync(keyFile).mode & 0o777, 0o600);

  // a wrong key, or none
  assert.equal((await tools(`${info.chave}x`)).status, 401);
  assert.equal((await fetch(`${base}/api/integracao/ferramentas`)).status, 401);
  // the list
  res = await tools(info.chave);
  assert.equal(res.status, 200);
  const list = await res.json();
  assert.match(list.instrucoes, /memoria_resumo/);
  assert.equal(list.ferramentas.length, 23);
  // a lista (mais de 1 KB) vai comprimida para quem aceita, com o Vary, e é o mesmo JSON
  const gz = await new Promise((resolve, reject) => {
    http.get(`${base}/api/integracao/ferramentas`, { headers: { authorization: `Bearer ${info.chave}`, "x-app": "CorrerIA", "accept-encoding": "gzip" } }, (r) => {
      const parts = [];
      r.on("data", (c) => parts.push(c));
      r.on("end", () => resolve({ status: r.statusCode, headers: r.headers, body: Buffer.concat(parts) }));
    }).on("error", reject);
  });
  assert.deepEqual([gz.status, gz.headers["content-encoding"], gz.headers.vary], [200, "gzip", "Accept-Encoding"]);
  assert.equal(Number(gz.headers["content-length"]), gz.body.length);
  assert.deepEqual(JSON.parse(zlib.gunzipSync(gz.body)), list);
  // 1.54.0: the agora (the Agora of the CorrerIA asks every minute) is not a use
  res = await call(info.chave, "agora");
  assert.equal(res.status, 200);
  assert.ok(Array.isArray(JSON.parse((await res.json()).texto).linhas));
  assert.equal((await a.call("memoria/bootstrap")).correria.ultimo, null);
  // a read
  res = await call(info.chave, "resumo");
  assert.equal(res.status, 200);
  assert.ok(JSON.parse((await res.json()).texto).blocos.some((x) => x.id === "mercado0001"));
  // a write: the other screen hears the sheet and who used it
  res = await call(info.chave, "nova_folha", { bloco: "Mercado", texto: "Feira de domingo\nbanana e maçã" });
  assert.equal(res.status, 200);
  const created = (await res.json()).texto;
  assert.match(created, /^Folha criada: folha 3 de Mercado \(“Feira de domingo”\)\. id: [a-f0-9]{12}$/);
  const id = created.match(/id: (\w+)$/)[1];
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "page" && e.page.id === id && e.page.text === "Feira de domingo\nbanana e maçã")));
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "correria" && e.ultimo.cliente === "Claude")));
  const boot = await a.call("memoria/bootstrap");
  assert.equal(boot.correria.ultimo.cliente, "Claude");
  assert.ok(boot.data.pages.some((p) => p.id === id));
  // 1.53.0: the options go by the way of the screen (the other screen hears them) and the backup goes to the share
  res = await call(info.chave, "mudar_opcoes", { letra_de_mao: true });
  assert.equal(res.status, 200);
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "settings" && e.app && e.app.hand === true)));
  res = await call(info.chave, "fazer_backup");
  assert.equal(res.status, 200);
  assert.match((await res.json()).texto, /^Backup salvo em .+\.zip\.$/);
  // errors: a bad argument says what works (400), no such tool (404), not JSON (400), another method (405)
  res = await call(info.chave, "ler_bloco", { bloco: "Academia" });
  assert.equal(res.status, 400);
  assert.match((await res.json()).erro, /^Bloco não encontrado: Academia\. Os blocos: Mercado \(mercado0001\)/);
  res = await call(info.chave, "voar");
  assert.equal(res.status, 404);
  assert.equal((await res.json()).erro, "Ferramenta desconhecida: voar.");
  res = await tools(info.chave, { method: "POST", body: "{nada" });
  assert.equal(res.status, 400);
  assert.equal((await tools(info.chave, { method: "PUT", body: "{}" })).status, 405);
  // it doesn't depend on Usar IA (the AI is the CorrerIA's, the Claude's or the Gemini's)
  await a.call("memoria/settings/save", { app: { ai_off: true } });
  res = await call(info.chave, "apagar_folha", { folha: id });
  assert.equal(res.status, 200);
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "page_deleted" && e.id === id)));
  // 1.105.0 (o dono: «Sim, todos»): o que está desligado sai da lista e do recursos do correria.json, gravado de novo
  assert.equal(JSON.parse(fs.readFileSync(shareFile, "utf8")).recursos.ia, false);
  assert.ok(!(await (await tools(info.chave)).json()).ferramentas.some((f) => f.nome === "ler_arquivo"), "sem o Usar IA, sem ler_arquivo");
  await a.call("memoria/settings/save", { app: { ai_off: null, cats_off: true } });
  const semCats = JSON.parse(fs.readFileSync(shareFile, "utf8"));
  assert.deepEqual([semCats.recursos.categorias, semCats.recursos.ia, semCats.novos.map((n) => n.tipo)], [false, true, ["folha", "bloco"]]);
  const lista = await (await tools(info.chave)).json();
  assert.deepEqual(lista.ferramentas.filter((f) => /categoria/.test(f.nome)).map((f) => f.nome), []);
  assert.equal(lista.ferramentas.length, 21);
  assert.ok(lista.ferramentas.some((f) => f.nome === "ler_arquivo"));
  assert.equal("categorias" in JSON.parse((await (await call(info.chave, "resumo")).json()).texto), false);
  res = await call(info.chave, "nova_categoria", { nome: "Viagens" });
  assert.deepEqual([res.status, (await res.json()).erro], [400, "Usar categorias está desligado no MemorIA (Mais › Configurações › Opções). Para ligar: memoria_mudar_opcoes com usar_categorias: true."]);
  await a.call("memoria/settings/save", { app: { cats_off: null } });
  assert.equal(JSON.parse(fs.readFileSync(shareFile, "utf8")).recursos.categorias, true);

  // off again: the file goes and the same key no longer works
  await a.call("memoria/settings/save", { app: { correria: null } });
  assert.equal(fs.existsSync(shareFile), false);
  assert.equal((await tools(info.chave)).status, 401);
  // on again: the same key
  await a.call("memoria/settings/save", { app: { correria: true } });
  assert.equal(JSON.parse(fs.readFileSync(shareFile, "utf8")).chave, info.chave);
  await a.call("memoria/settings/save", { app: { correria: null } });
  a.ws.close();
  b.ws.close();
});

test("De quem é: the people of the house and the person of each login; a block's owner and Arquivar over the WebSocket", async () => {
  const a = await screen();
  const b = await screen({ "x-remote-user-id": "u-beto", "x-remote-user-display-name": "Beto" });
  const other = await screen({ "x-remote-user-id": "u-tablet" });
  let boot = await a.call("memoria/bootstrap");
  assert.deepEqual(boot.people, ["Ana", "Beto"]);
  // 1.113.0: as pessoas e os pets da CronologIA com a cor de cada um, para os botões de pessoa
  const pessoas = [{ nome: "Ana", pet: false, cor: "rosa" }, { nome: "Rex", pet: true, cor: "ouro" }];
  assert.deepEqual(boot.pessoas, pessoas);
  assert.equal(boot.user.person, "Ana");
  boot = await b.call("memoria/bootstrap");
  assert.equal(boot.user.person, "Beto");
  assert.equal(boot.user.name, "Beto");
  // a login that is not a person of the house (a shared tablet): no person, it sees every block
  assert.deepEqual(await other.call("memoria/people"), { people: ["Ana", "Beto"], person: "", pessoas });
  await b.call("memoria/subscribe");
  let block = await a.call("memoria/block/save", { block: { id: "ingles00001", owner: "Beto" } });
  assert.equal(block.owner, "Beto");
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "block" && e.block.id === "ingles00001" && e.block.owner === "Beto")));
  block = await a.call("memoria/block/save", { block: { id: "ingles00001", archived: true } });
  assert.ok(block.archived > 0);
  assert.equal(block.owner, "Beto", "archiving keeps the owner");
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "block" && e.block.id === "ingles00001" && e.block.archived)));
  boot = await other.call("memoria/bootstrap");
  assert.equal(boot.data.blocks.find((x) => x.id === "ingles00001").archived, block.archived);
  assert.equal(boot.data.pages.filter((p) => p.block === "ingles00001").length, 1, "nothing deleted");
  block = await a.call("memoria/block/save", { block: { id: "ingles00001", archived: false, owner: "" } });
  assert.equal("archived" in block, false);
  assert.equal("owner" in block, false);
  a.ws.close();
  b.ws.close();
  other.ws.close();
});

test("CorrerIA: the summary's block of the moment is the one of the person who asks; de is a person of the house", async () => {
  const a = await screen();
  await a.call("memoria/settings/save", { app: { correria: true } });
  const key = JSON.parse(fs.readFileSync(path.join(dir, "share", "correria.json"), "utf8")).chave;
  const call = (nome, argumentos, pessoa) =>
    fetch(`${base}/api/integracao/ferramentas`, { method: "POST", headers: { authorization: `Bearer ${key}`, "content-type": "application/json" }, body: JSON.stringify({ nome, argumentos, pessoa, cliente: "WhatsApp" }) }).then(async (r) => ({ status: r.status, body: await r.json() }));
  // the person by the id (person.beto), whatever the name says
  let r = await call("resumo", {}, { id: "person.beto", nome: "Beto Silva" });
  assert.equal(r.status, 200);
  assert.equal(JSON.parse(r.body.texto).agora.pessoa, "Beto");
  r = await call("resumo", {}, { id: "", nome: "ana" });
  assert.equal(JSON.parse(r.body.texto).agora.pessoa, "Ana");
  // someone who is not a person of the house: the Agora of anyone
  r = await call("resumo", {}, { id: "", nome: "Visita" });
  assert.equal(JSON.parse(r.body.texto).agora.pessoa, undefined);
  r = await call("editar_bloco", { bloco: "Reforma", de: "Carla" }, { id: "person.ana", nome: "Ana" });
  assert.equal(r.status, 400);
  assert.equal(r.body.erro, "Pessoa não encontrada: Carla. As pessoas da casa: Ana, Beto. Vazio ou Todos: de todos.");
  r = await call("editar_bloco", { bloco: "Reforma", de: "beto" }, { id: "person.ana", nome: "Ana" });
  assert.equal(r.status, 200);
  assert.match(r.body.texto, /^Bloco alterado: Reforma da cozinha · categoria Casa · de Beto ·/);
  r = await call("editar_bloco", { bloco: "Reforma", de: "" }, { id: "person.ana", nome: "Ana" });
  assert.equal(r.status, 200);
  await a.call("memoria/settings/save", { app: { correria: null } });
  a.ws.close();
});

test("1.13.0: the trechos of now for the CronologIA, with the key of share/memoria/integracao.json, for each person", async () => {
  const info = JSON.parse(fs.readFileSync(path.join(dir, "share", "integracao.json"), "utf8"));
  assert.equal(info.app, "memoria");
  assert.deepEqual(Object.keys(info).slice(0, 2), ["app", "nome"], "the start is the same in every app of the family");
  assert.equal(info.nome, "MemorIA");
  assert.ok(Number.isFinite(Date.parse(info.gravado_em)) && /Z$/.test(info.gravado_em), "gravado_em with the zone");
  assert.equal(info.agora, "/api/integracao/agora");
  assert.ok(info.url && info.chave.length >= 32 && info.versao, "address, key and version");
  assert.equal(info.painel, null, "not in Home Assistant: no address of the panel");
  if (process.platform !== "win32") assert.equal(fs.statSync(path.join(dir, "share", "integracao.json")).mode & 0o777, 0o600);
  assert.notEqual(info.chave, fs.existsSync(path.join(dir, "share", "correria.json")) ? JSON.parse(fs.readFileSync(path.join(dir, "share", "correria.json"), "utf8")).chave : "", "a key of its own");
  const get = (q, key = info.chave) => fetch(`${base}/api/integracao/agora${q}`, { headers: key ? { authorization: `Bearer ${key}`, "x-app": "CronologIA" } : {} }).then(async (r) => ({ status: r.status, body: await r.json() }));
  assert.equal((await get("", "")).status, 401);
  assert.equal((await get("", "outra-chave-qualquer-com-mais-de-32-letras")).status, 401);
  let r = await get("");
  assert.equal(r.status, 200);
  assert.equal(r.body.pessoa, "");
  assert.deepEqual(r.body.trechos.map((t) => t.inicio).sort(), ["05:00", "09:00", "19:30"]);
  assert.deepEqual(r.body.trechos.map((t) => t.agora), [true, false, false], "now first");
  // 1.33.0: ?proximos= (the Tela cheia of the CronologIA steps through them): 0 only now; more than there are, each once
  assert.equal((await get("?proximos=0")).body.trechos.length, 1);
  assert.equal((await get("?proximos=1")).body.trechos.length, 2);
  assert.equal((await get("?proximos=8")).body.trechos.length, 3);
  // 1.15.1: at the clock of the phone (hora, dia): at 06:00 the Mercado of 05:00 holds, whatever the clock of the server
  const today = new Date();
  const dia = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  r = await get(`?hora=06:00&dia=${dia}`);
  assert.deepEqual([r.body.trechos[0].inicio, r.body.trechos[0].agora, r.body.trechos[0].papel, r.body.trechos[0].letra], ["05:00", true, "pautado", "mao"]);
  r = await get(`?hora=20:00&dia=${dia}`);
  assert.deepEqual([r.body.trechos[0].inicio, r.body.trechos[0].agora], ["19:30", true]);
  // Inglês becomes Beto's: Beto (by his login or his person) sees it, Ana doesn't; someone else: every block
  const a = await screen();
  await a.call("memoria/block/save", { block: { id: "ingles00001", owner: "Beto" } });
  r = await get("?usuario=u-beto");
  assert.equal(r.body.pessoa, "Beto");
  assert.ok(r.body.trechos.some((t) => t.bloco === "Inglês"));
  r = await get("?pessoa=person.beto");
  assert.equal(r.body.pessoa, "Beto");
  r = await get(`?usuario=u-ana&pessoa=${encodeURIComponent("beto")}`);
  assert.equal(r.body.pessoa, "Ana", "the login first");
  assert.ok(!r.body.trechos.some((t) => t.bloco === "Inglês"));
  r = await get("?usuario=u-tablet&pessoa=Visita");
  assert.equal(r.body.pessoa, "");
  assert.ok(r.body.trechos.some((t) => t.bloco === "Inglês"));
  await a.call("memoria/block/save", { block: { id: "ingles00001", owner: "" } });
  a.ws.close();
});

test("1.14.0: Fica no Agora saved on the sheet, and the marks of the Agora reach the other screens (the text stays)", async () => {
  const a = await screen();
  const b = await screen();
  await b.call("memoria/subscribe");
  const page = await a.call("memoria/page/save", { page: { block: "mercado0001", text: "Feira\n☐ Banana\n☐ Alface", times: ["08:00"], dur: 120 } });
  assert.equal(page.dur, 120);
  const marks = await a.call("memoria/marks/save", { page_id: page.id, at: "2026-11-09T08:00", lines: ["Banana"] });
  assert.deepEqual(marks, { at: "2026-11-09T08:00", lines: ["Banana"] });
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "marks" && e.id === page.id && e.marks && e.marks.lines[0] === "Banana")));
  const boot = await b.call("memoria/bootstrap");
  assert.equal(boot.data.pages.find((p) => p.id === page.id).text, "Feira\n☐ Banana\n☐ Alface", "the text of the sheet doesn't change");
  await assert.rejects(a.call("memoria/marks/save", { page_id: page.id, at: "amanhã", lines: [] }), /horário inválido/);
  assert.equal(await a.call("memoria/marks/save", { page_id: page.id, at: "2026-11-09T08:00", lines: [] }), null);
  await a.call("memoria/page/delete", { page_id: page.id });
  a.ws.close();
  b.ws.close();
});

test("Mais › Configurações › Dados over the server: export, import, backups in share, versions and start over", async () => {
  const a = await screen();
  // export: the whole data, the spreadsheet and the ZIP; another format is not there
  let res = await fetch(`${base}/api/export/json`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-disposition"), /attachment; filename="memoria-\d{4}-\d\d-\d\d.*\.json"/);
  const json = await res.json();
  assert.ok(json.blocks.length > 0 && json.pages.length > 0);
  res = await fetch(`${base}/api/export/csv`);
  assert.match(res.headers.get("content-type"), /text\/csv/);
  assert.match(await res.text(), /Mercado/);
  res = await fetch(`${base}/api/export/zip`);
  const zip = Buffer.from(await res.arrayBuffer());
  assert.equal(zip.subarray(0, 2).toString("latin1"), "PK");
  assert.equal((await fetch(`${base}/api/export/pdf`)).status, 404);
  // import: a .json and the .zip of the export; something else says why
  res = await fetch(`${base}/api/import`, { method: "POST", headers: { "x-file-name": encodeURIComponent("cópia.json") }, body: JSON.stringify(json) });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).blocks, json.blocks.length);
  res = await fetch(`${base}/api/import`, { method: "POST", headers: { "x-file-name": "memoria.zip" }, body: zip });
  assert.equal(res.status, 200);
  res = await fetch(`${base}/api/import`, { method: "POST", headers: { "x-file-name": "%E0%A4%A" }, body: "não é json" });
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /não é um backup do MemorIA/);
  // backups in share/memoria: create, list, restore; a name that isn't one is refused
  const made = await a.call("memoria/backups/create");
  assert.match(made.name, /^memoria-.*\.zip$/);
  assert.equal(made.folder, "share/memoria");
  const list = await a.call("memoria/backups/list");
  assert.equal(list.available, true);
  assert.ok(list.backups.some((b) => b.name === made.name && b.size > 0));
  await a.call("memoria/data/erase");
  assert.equal((await a.call("memoria/bootstrap")).data.blocks.length, 0, "Começar do zero: no blocks");
  const back = await a.call("memoria/backups/restore", { name: made.name });
  assert.equal(back.blocks, json.blocks.length, "the backup brings them back");
  await assert.rejects(a.call("memoria/backups/restore", { name: "../memoria.json" }), /Backup inválido/);
  await assert.rejects(a.call("memoria/backups/restore", { name: "memoria-2020-01-01-0000.zip" }), /não existe mais/);
  // versions: one before importing, restoring and erasing; restore one
  const versions = await a.call("memoria/versions/list");
  assert.ok(versions.length >= 2);
  assert.ok(versions.some((v) => /importar|restaurar|zero|apagar/.test(v.reason)), JSON.stringify(versions.map((v) => v.reason)));
  const restored = await a.call("memoria/versions/restore", { name: versions[0].name });
  assert.equal(typeof restored.blocks, "number");
  await assert.rejects(a.call("memoria/versions/restore", { name: "nada.json" }), /Versão inválida/);
  // an unknown command and a message that is not JSON
  await assert.rejects(a.call("memoria/nada"), /Comando desconhecido/);
  a.ws.send("isto não é json");
  a.ws.close();
});

test("the edges of the server: what is too big, what is not JSON, a page already seen, another path", async () => {
  const a = await screen();
  const b = await screen();
  // ping (the screen checks the connection), the people and the state of the AI
  const pong = new Promise((resolve) => a.ws.addEventListener("message", (m) => JSON.parse(m.data).type === "pong" && resolve(JSON.parse(m.data))));
  a.ws.send(JSON.stringify({ id: 9001, type: "ping" }));
  assert.deepEqual(await pong, { id: 9001, type: "pong" });
  const who = await a.call("memoria/people");
  assert.ok(Array.isArray(who.people));
  const st = await a.call("memoria/ai/status");
  assert.equal(st.ready, true);
  // a block deleted: the other screens hear it; a screen that stopped listening does not
  const sub = await new Promise((resolve) => {
    const id = 9002;
    b.ws.addEventListener("message", function on(m) {
      if (JSON.parse(m.data).id === id) (b.ws.removeEventListener("message", on), resolve(id));
    });
    b.ws.send(JSON.stringify({ id, type: "memoria/subscribe" }));
  });
  const block = await a.call("memoria/block/save", { block: { name: "Para apagar" } });
  const del = await a.call("memoria/block/delete", { block_id: block.id });
  assert.ok(Array.isArray(del.pages));
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "block_deleted" && e.id === block.id)));
  await b.call("unsubscribe_events", { subscription: sub });
  const heard = b.events.length;
  const outro = await a.call("memoria/block/save", { block: { name: "Outro" } });
  await a.call("memoria/block/delete", { block_id: outro.id });
  await new Promise((r) => setTimeout(r, 150));
  assert.equal(b.events.length, heard, "no more events for it");
  // a body that is not JSON; one larger than 30 MB (the Importar: 500 MB) is refused (the connection may close before the answer is read)
  for (const route of ["/api/extract", "/api/chat"]) {
    const res = await fetch(`${base}${route}`, { method: "POST", body: "isto não é json" });
    assert.deepEqual([res.status, res.headers.get("vary"), (await res.json()).error], [400, "Accept-Encoding", "JSON inválido"], route);
  }
  // um endereço que o URL não lê (//, uma porta que não existe): 400 em texto, sem derrubar o servidor
  for (const alvo of ["//", "//x:99999/a"]) {
    const cru = await new Promise((resolve) => {
      const sock = net.connect(Number(new URL(base).port), "127.0.0.1", () => sock.write(`GET ${alvo} HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n`));
      const parts = [];
      sock.on("data", (d) => parts.push(d));
      sock.on("end", () => resolve(Buffer.concat(parts).toString("utf8")));
      sock.on("error", () => resolve(Buffer.concat(parts).toString("utf8")));
    });
    assert.match(cru, /^HTTP\/1\.1 400 /, alvo);
    assert.match(cru, /content-type: text\/plain; charset=utf-8/i, alvo);
    assert.match(cru, /\r\n\r\n(?:[0-9a-f]+\r\n)?Endereço inválido\./, alvo);
  }
  const big = (route) =>
    new Promise((resolve) => {
      const req = http.request(`${base}${route}`, { method: "POST", headers: { "content-type": "application/octet-stream" } }, (res) => {
        res.resume();
        resolve(res.statusCode);
      });
      req.on("error", () => resolve("fechou"));
      const chunk = Buffer.alloc(1024 * 1024, 97);
      let sent = 0;
      const more = () => {
        while (sent < 32) {
          sent++;
          if (!req.write(chunk)) return req.once("drain", more);
        }
        req.end();
      };
      more();
    });
  for (const route of ["/api/extract", "/api/chat", "/api/foto"]) assert.ok([413, "fechou"].includes(await big(route)), route);
  assert.equal((await fetch(`${base}/api/export/json`)).status, 200, "the server goes on after it");
  // a page the browser already has: 304, nothing sent again; HEAD: only the headers
  const first = await fetch(`${base}/`);
  assert.equal(first.headers.get("referrer-policy"), "same-origin");
  assert.equal(first.headers.get("cross-origin-resource-policy"), "same-origin");
  assert.match(String(first.headers.get("permissions-policy") || ""), /geolocation=\(\)/);
  assert.match(String(first.headers.get("content-security-policy") || ""), /frame-ancestors 'self'/);
  const etag = first.headers.get("etag");
  assert.ok(etag);
  await first.arrayBuffer();
  const again = await fetch(`${base}/`, { headers: { "If-None-Match": etag } });
  assert.equal(again.status, 304);
  const head = await fetch(`${base}/`, { method: "HEAD" });
  assert.deepEqual([head.status, (await head.arrayBuffer()).byteLength], [200, 0]);
  const rawJs = await fetch(`${base}/memoria.js`, { headers: { "accept-encoding": "identity" } });
  assert.equal(rawJs.status, 200);
  assert.equal(rawJs.headers.get("content-encoding"), null);
  await rawJs.arrayBuffer();
  const gzJs = await fetch(`${base}/memoria.js`, { headers: { "accept-encoding": "gzip" } });
  assert.equal(gzJs.status, 200);
  assert.equal(gzJs.headers.get("content-encoding"), "gzip");
  assert.equal(gzJs.headers.get("vary"), "Accept-Encoding");
  await gzJs.arrayBuffer();
  assert.equal((await fetch(`${base}/nada.js`)).status, 404);
  assert.equal((await fetch(`${base}/`, { method: "DELETE" })).status, 404);
  // the WebSocket only at /ws
  const other = new WebSocket(`${base.replace("http", "ws")}/outro`);
  assert.equal(await new Promise((resolve) => ((other.onopen = () => resolve("abriu")), (other.onerror = () => resolve("recusado")))), "recusado");
  a.ws.close();
  b.ws.close();
});

test("Memória da IA: a tela lê, guarda e apaga; fica na pasta share da casa, para todos os apps", async () => {
  const c = await screen();
  const SHARE = dir; // SHARE_DIR é a pasta do app (share/memoria): a da casa é a de cima
    assert.deepEqual(await c.call("memoria/memoria_ia/get"), { lista: [], max: 60 });
  const r = await c.call("memoria/memoria_ia/add", { texto: "  O café é   sempre o da marca azul " });
  assert.deepEqual(r.lista.map((x) => [x.texto, x.app]), [["O café é sempre o da marca azul", "MemorIA"]]);
  const arq = path.join(SHARE, "familia", "memoria_ia.json");
  assert.equal(JSON.parse(fs.readFileSync(arq, "utf8")).lista[0].texto, "O café é sempre o da marca azul");
  await assert.rejects(c.call("memoria/memoria_ia/add", { texto: " a " }), (e) => e.code === "invalid_format" && e.message === "Escreva o que é para lembrar.");
  // outro app da casa escreve no mesmo arquivo: aparece aqui
  const v = JSON.parse(fs.readFileSync(arq, "utf8"));
  v.lista.push({ id: "i1", texto: "A feira é no sábado", em: "2026-11-02T09:30:00-0300", app: "InventarIA" });
  fs.writeFileSync(arq, JSON.stringify(v));
  assert.deepEqual((await c.call("memoria/memoria_ia/get")).lista.map((x) => x.app), ["MemorIA", "InventarIA"]);
  assert.deepEqual((await c.call("memoria/memoria_ia/del", { frase: r.lista[0].id })).lista.map((x) => x.texto), ["A feira é no sábado"]);
  c.ws.close();
});

// 1.104.0 (o dono: «gráficos que realmente importam»): o histórico dos Gráficos pelo servidor de verdade
test("1.104.0: o histórico: quem escreveu cada folha, as marcas do Agora, as caixas abertas, os arquivos em /data e o Relatório", async () => {
  const beto = await screen({ "x-remote-user-id": "u-beto", "x-remote-user-display-name": "Beto" });
  await beto.call("memoria/bootstrap"); // a lista das pessoas da casa (Beto é person.beto)
  const block = await beto.call("memoria/block/save", { block: { name: "Feira do Beto" } });
  const page = await beto.call("memoria/page/save", { page: { block: block.id, text: "Feira\n☐ Banana\n☐ Alface" } });
  await beto.call("memoria/page/save", { page: { id: page.id, text: "Feira\n☑ Banana\n☐ Alface" } });
  await beto.call("memoria/marks/save", { page_id: page.id, at: "2026-11-09T08:00", lines: ["Alface"] });
  const h = await beto.call("memoria/historico");
  const hoje = new Date();
  const dia = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
  assert.deepEqual(h.edicoes.filter((e) => e[1] === block.id), [[dia, block.id, "Beto", 1]], "a mesma folha conta uma vez no dia");
  assert.deepEqual(h.marcas.filter((m) => m[1] === block.id), [[dia, block.id]]);
  const meus = Object.entries(h.checks).filter(([k]) => k.startsWith(`${page.id}:`));
  assert.deepEqual(meus.map(([, v]) => v).sort(), [[dia], [dia, dia]]);
  assert.ok(await waitFor(() => fs.existsSync(path.join(dir, "historico_edicoes.json")) && fs.existsSync(path.join(dir, "historico_checks.json"))), "gravados em /data");
  if (process.platform !== "win32") assert.equal(fs.statSync(path.join(dir, "historico_checks.json")).mode & 0o777, 0o600);
  // o Relatório tem os números e os gráficos dos Gráficos
  const rel = await (await fetch(`${base}/relatorio?parte=1`)).text();
  assert.match(rel, /<div class="resumo">/);
  assert.match(rel, /data-g="habito"/);
  // começar do zero (1.120.0: a Ana, que administra o Home Assistant): o histórico também
  const ana = await screen();
  await ana.call("memoria/data/erase");
  ana.ws.close();
  const zero = await beto.call("memoria/historico");
  assert.deepEqual([zero.edicoes, zero.marcas, zero.checks], [[], [], {}]);
  beto.ws.close();
});

// 1.106.0 (o dono: «Podem fazer o Gemini no memória também»): «Mandar ao Gemini Notebook» pelo servidor de verdade, com um
// estado.json do CorrerIA inventado na pasta share
test("1.106.0: Gemini Notebook: só conectado; o bloco vai para a pasta de entrada; o status chega a todas as telas", async () => {
  const estadoDir = path.join(dir, "correria", "notebook");
  const estado = (v) => {
    fs.mkdirSync(estadoDir, { recursive: true });
    fs.writeFileSync(path.join(estadoDir, "estado.json"), JSON.stringify(v));
  };
  const shareFile = path.join(dir, "share", "correria.json");
  const entrada = path.join(dir, "share", "notebook", "entrada");
  const a = await screen();
  const b = await screen();
  await b.call("memoria/subscribe");
  const boot = await a.call("memoria/bootstrap");
  assert.deepEqual(boot.notebook, { conectado: false, blocos: {} });
  const block = await a.call("memoria/block/save", { block: { name: "Receitas da Carla" } });
  await a.call("memoria/page/save", { page: { block: block.id, text: "Bolo de fubá\n☐ Fubá\n☑ Ovos" } });
  // desconectado (sem o estado.json, ou sem o CorrerIA ligado aqui): não manda
  await assert.rejects(a.call("memoria/notebook/mandar", { block_id: block.id }), /não está conectado/);
  estado({ conectado: true, ultimo: {} });
  await new Promise((r) => setTimeout(r, 300));
  assert.equal((await a.call("memoria/notebook")).conectado, false, "o CorrerIA desligado aqui");
  await a.call("memoria/settings/save", { app: { correria: true } });
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "notebook" && e.notebook.conectado)), "as telas ouvem");
  assert.equal(JSON.parse(fs.readFileSync(shareFile, "utf8")).recursos.notebook, true);
  const info = JSON.parse(fs.readFileSync(shareFile, "utf8"));
  const tools = (init = {}) => fetch(`${base}/api/integracao/ferramentas`, { ...init, headers: { authorization: `Bearer ${info.chave}`, "x-app": "CorrerIA", "content-type": "application/json" } });
  assert.ok((await (await tools()).json()).ferramentas.some((f) => f.nome === "mandar_ao_notebook"));
  await assert.rejects(a.call("memoria/notebook/mandar", { block_id: "naoexiste01" }), /bloco não existe/);
  const st = await a.call("memoria/notebook/mandar", { block_id: block.id });
  assert.deepEqual(st.blocos[block.id], { estado: "fila", texto: "Na fila do CorrerIA" });
  const arqs = fs.readdirSync(entrada).filter((f) => f.startsWith(block.id));
  assert.equal(arqs.length, 2);
  const slug = arqs[0].replace(/\.(md|json)$/, "");
  assert.match(slug, new RegExp(`^${block.id}-\\d{8}$`));
  assert.equal(fs.readFileSync(path.join(entrada, `${slug}.md`), "utf8"), "# Receitas da Carla\n\n## Bolo de fubá\n\n- [ ] Fubá\n- [x] Ovos\n");
  const meta = JSON.parse(fs.readFileSync(path.join(entrada, `${slug}.json`), "utf8"));
  assert.match(meta.titulo, /^Receitas da Carla — \d\d\/\d\d\/\d{4}$/);
  assert.equal(meta.app, "memoria");
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "notebook" && (e.notebook.blocos[block.id] || {}).estado === "fila")));
  // o CorrerIA mandou: a tela ouve «Enviado ao Gemini Notebook em dd/mm»
  estado({ conectado: true, ultimo: { [`memoria/${slug}`]: { estado: "enviado", em: new Date().toISOString(), fonte_id: "f1" } } });
  assert.ok(await waitFor(() => b.events.some((e) => e.kind === "notebook" && /^Enviado ao Gemini Notebook em \d\d\/\d\d$/.test((e.notebook.blocos[block.id] || {}).texto || ""))));
  // pela ferramenta do CorrerIA («manda o bloco X para o notebook»)
  let res = await tools({ method: "POST", body: JSON.stringify({ nome: "mandar_ao_notebook", argumentos: { bloco: "Receitas da Carla" }, pessoa: { id: "person.ana", nome: "Ana" }, cliente: "CorrerIA" }) });
  assert.equal(res.status, 200);
  assert.match((await res.json()).texto, /^O bloco Receitas da Carla foi para a fila do CorrerIA/);
  assert.ok(await waitFor(() => (b.events.filter((e) => e.kind === "notebook").at(-1).notebook.blocos[block.id] || {}).estado === "fila"));
  // a chave do bloco
  assert.equal((await a.call("memoria/block/save", { block: { id: block.id, nb_auto: true } })).nb_auto, true);
  // desconectado no CorrerIA: some da lista e o correria.json diz
  estado({ conectado: false });
  assert.ok(await waitFor(() => JSON.parse(fs.readFileSync(shareFile, "utf8")).recursos.notebook === false));
  assert.equal((await a.call("memoria/notebook")).conectado, false);
  assert.ok(!(await (await tools()).json()).ferramentas.some((f) => f.nome === "mandar_ao_notebook"));
  res = await tools({ method: "POST", body: JSON.stringify({ nome: "mandar_ao_notebook", argumentos: { bloco: "Receitas da Carla" }, pessoa: { id: "person.ana", nome: "Ana" }, cliente: "CorrerIA" }) });
  assert.deepEqual([res.status, /não está conectado/.test((await res.json()).erro)], [400, true]);
  await a.call("memoria/settings/save", { app: { correria: null } });
  fs.rmSync(path.join(dir, "correria"), { recursive: true, force: true });
  a.ws.close();
  b.ws.close();
});

test("1.108.0: com o CorrerIA ligado, o Claude de lá na caixa da IA, a Conversa por ele e o Uso da IA (um CorrerIA de mentira)", async () => {
  const pedidos = [];
  const correria = http.createServer((req, res) => {
    const partes = [];
    req.on("data", (p) => partes.push(p));
    req.on("end", () => {
      pedidos.push({ url: req.url, headers: req.headers, corpo: JSON.parse(Buffer.concat(partes).toString("utf8")) });
      res.writeHead(200, { "content-type": "application/json" });
      if (req.url === "/api/central/transcrever") return res.end(JSON.stringify({ texto: "Regar as plantas", uso: { entrada: 40, saida: 4, custo_usd: 0.0001 } }));
      res.end(JSON.stringify({ data: { resposta: "Oi, pelo CorrerIA.", acoes: [] }, ia: "correria.claude", modelo: "claude-de-mentira", uso: { entrada: 900, saida: 100, custo_usd: 0.003 } }));
    });
  });
  await new Promise((r) => correria.listen(0, "127.0.0.1", r));
  const a = await screen();
  try {
    // o share/correria/central.json, ao lado do share/memoria
    fs.mkdirSync(path.join(dir, "correria"), { recursive: true });
    fs.writeFileSync(path.join(dir, "correria", "central.json"), JSON.stringify({ versao: 1, url: `http://127.0.0.1:${correria.address().port}`, ip_url: null, gerar: { rota: "/api/central/gerar" }, transcrever: { id: "correria.gemini", nome: "Gemini (pelo CorrerIA)", rota: "/api/central/transcrever" }, ia: [{ id: "correria.claude", nome: "Claude (pelo CorrerIA)", modelo: "claude-de-mentira" }], gravado_em: "2026-12-14T08:00:00-03:00" }));
    assert.ok((await a.call("memoria/ai/status")).entities.every((e) => e.id.startsWith("ai_task.")), "a opção CorrerIA desligada: só as do Home Assistant");
    await a.call("memoria/settings/save", { app: { correria: true, ai_entity: "correria.claude" } });
    const st = await a.call("memoria/ai/status");
    assert.deepEqual(st.entities.at(-1), { id: "correria.claude", name: "Claude (pelo CorrerIA)", images: true, available: true });
    assert.deepEqual(st.using, { id: "correria.claude", name: "Claude (pelo CorrerIA)" });
    const out = await a.call("memoria/ai/chat", { messages: [{ role: "user", text: "Oi" }], context: { blocos: [] } });
    assert.equal(out.reply, "Oi, pelo CorrerIA.");
    const chave = JSON.parse(fs.readFileSync(path.join(dir, "share", "correria.json"), "utf8")).chave;
    assert.deepEqual([pedidos.length, pedidos[0].url, pedidos[0].headers.authorization, pedidos[0].headers["x-app"], pedidos[0].corpo.task_name], [1, "/api/central/gerar", `Bearer ${chave}`, "memoria", "MemorIA: Conversa por chat"]);
    const uso = await a.call("memoria/usage");
    assert.deepEqual([uso.ultimas[0].ia, uso.ultimas[0].tokens, uso.ultimas[0].custo_usd], ["correria.claude", 1000, 0.003]);
    // 1.125.0: o Falar com o Gemini do CorrerIA: a escolha fica guardada, o áudio vai por lá e entra no Uso da IA
    await a.call("memoria/settings/save", { app: { voice_engine: "correria.gemini" } });
    const fala = await a.call("memoria/voice/status");
    assert.deepEqual([fala.ready, fala.selected, fala.name, fala.missing], [true, "correria.gemini", "Gemini (pelo CorrerIA)", false]);
    const pcm = Buffer.alloc(32000, 3);
    const r = await fetch(`${base}/api/voice`, { method: "POST", body: pcm });
    assert.deepEqual([r.status, (await r.json()).text], [200, "Regar as plantas"]);
    const p = pedidos.pop();
    assert.deepEqual([p.url, p.headers["x-app"], p.corpo.audio], ["/api/central/transcrever", "memoria", pcm.toString("base64")]);
    const voz = (await a.call("memoria/usage")).ultimas[0];
    assert.deepEqual([voz.tipo, voz.ia, voz.tokens, voz.custo_usd], ["voz", "correria.gemini", 44, 0.0001]);
    await a.call("memoria/settings/save", { app: { voice_engine: null } });
    // desligada de novo: a escolhida sai, o cartão diz, e nada vai para outra IA
    await a.call("memoria/settings/save", { app: { correria: null } });
    const fora = await a.call("memoria/ai/status");
    assert.equal(fora.ready, false);
    assert.match(fora.reason, /^O Claude pelo CorrerIA não está mais disponível/);
    await assert.rejects(a.call("memoria/ai/chat", { messages: [{ role: "user", text: "Oi" }], context: { blocos: [] } }), /não está mais disponível/);
    assert.equal(pedidos.length, 1);
  } finally {
    await a.call("memoria/settings/save", { app: { correria: null, ai_entity: null } });
    a.ws.close();
    await new Promise((r) => (correria.closeAllConnections(), correria.close(() => r())));
    fs.rmSync(path.join(dir, "correria"), { recursive: true, force: true });
  }
});
