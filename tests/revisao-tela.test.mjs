// A revisão completa, na tela (frontend/src): a fila da conexão (api.js) não manda depois o que a tela já ouviu como
// falha; o Novo bloco salvando não salva duas vezes; o Enter de quem ainda compõe a palavra no teclado não salva; a
// folha que outro aparelho só mudou de horário não vira conflito; Marcar no Agora manda só a linha que mudou.
// Uma casa inventada (Ana e Beto). O api.js roda com uma WebSocket, um fetch e uma janela de mentira.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fold, enterKey, naoDeu } from "../frontend/src/util.js";
import { checkOf } from "../memoria/rootfs/app/lib/writing.js";
import { ownerName } from "../memoria/rootfs/app/lib/schedule.js";

const appSrc = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");

/** Um método da classe da tela (`  nome(args) {` até o `  }` dele), num objeto, para chamar com um `this` de mentira. */
function metodo(cabeca) {
  const i = appSrc.indexOf(`\n  ${cabeca} {\n`);
  assert.ok(i > 0, cabeca);
  const fim = appSrc.indexOf("\n  }\n", i);
  const corpo = appSrc.slice(i + 1, fim + 4);
  return new Function("fold", "checkOf", "ownerName", "naoDeu", `return ({${corpo}});`)(fold, checkOf, ownerName, naoDeu);
}

// ---------- api.js: a WebSocket e a página de mentira

class WsDeMentira {
  static todas = [];
  constructor(url) {
    this.url = url;
    this.enviadas = [];
    WsDeMentira.todas.push(this);
  }
  send(t) {
    this.enviadas.push(JSON.parse(t));
  }
  resposta(id, result, error) {
    this.onmessage({ data: JSON.stringify(error ? { type: "result", id, success: false, error } : { type: "result", id, success: true, result }) });
  }
}

const tipos = (ws) => ws.enviadas.map((m) => m.type);
let A; // o módulo api.js
const respostas = [];
const pedidos = [];

before(async () => {
  globalThis.window = globalThis;
  globalThis.location = { href: "http://casa.local:8123/api/hassio_ingress/abc/", protocol: "http:" };
  globalThis.WebSocket = WsDeMentira;
  globalThis.document = { documentElement: { getAttribute: () => globalThis.temaDaPagina ?? null } };
  globalThis.matchMedia = () => ({ matches: true });
  globalThis.fetch = async (url, op) => {
    pedidos.push({ url: String(url), op });
    const r = respostas.shift();
    if (r instanceof Error) throw r;
    return { ok: r.status < 400, status: r.status, json: async () => (r.body === undefined ? Promise.reject(new Error("não é JSON")) : r.body) };
  };
  A = await import("../frontend/src/api.js");
});

after(() => {
  delete globalThis.parent;
});

describe("revisão: api.js, a fila enquanto a conexão não abre", () => {
  it("o que a tela já ouviu como «Sem conexão» não vai quando a conexão volta (antes: o Apagar bloco ia minutos depois)", async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    WsDeMentira.todas.length = 0;
    const api = new A.Api();
    const ws1 = WsDeMentira.todas[0];
    assert.equal(ws1.url, "ws://casa.local:8123/api/hassio_ingress/abc/ws");
    const apagar = api.deleteBlock("ideias00001");
    const salvar = api.savePage({ id: "pg000000001", text: "Feira da Ana" });
    const solta = { type: "memoria/x", id: 999 }; // sem ninguém esperando (nada a recusar): continua na fila
    api.conn._send(solta);
    assert.equal(api.conn.queue.length, 3);
    ws1.onclose(); // não abriu: cai
    await assert.rejects(apagar, { code: "disconnected", message: "Sem conexão com o Home Assistant. Tente de novo." });
    await assert.rejects(salvar, { code: "disconnected" });
    assert.deepEqual(api.conn.queue.map((q) => q.id), [999]);
    t.mock.timers.tick(1000);
    const ws2 = WsDeMentira.todas[1];
    ws2.onopen();
    assert.deepEqual(tipos(ws2), ["memoria/x"], "nem o Apagar bloco nem a folha");
    assert.deepEqual(api.conn.queue, []);
    // e o que vai depois de aberta, vai já
    const depois = api.deleteBlock("ideias00001");
    assert.deepEqual(ws2.enviadas.at(-1), { type: "memoria/block/delete", block_id: "ideias00001", id: ws2.enviadas.at(-1).id });
    ws2.resposta(ws2.enviadas.at(-1).id, { ok: true });
    assert.deepEqual(await depois, { ok: true });
  });

  it("a fila que espera a conexão abrir vai inteira, na ordem; caindo de novo, espera mais (até 15 s)", async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    WsDeMentira.todas.length = 0;
    const status = [];
    const api = new A.Api();
    api.onStatus((up) => status.push(up));
    let voltas = 0;
    api.onReconnect(() => voltas++);
    const um = api.bootstrap();
    const dois = api.people();
    const ws1 = WsDeMentira.todas[0];
    ws1.onopen();
    assert.deepEqual(tipos(ws1), ["memoria/bootstrap", "memoria/people"]);
    ws1.resposta(ws1.enviadas[0].id, { data: 1 });
    ws1.resposta(ws1.enviadas[1].id, null, { message: "Não deu", code: "x", page: { id: "pg1" } });
    assert.deepEqual(await um, { data: 1 });
    await assert.rejects(dois, (e) => e.message === "Não deu" && e.code === "x" && e.page.id === "pg1");
    ws1.onmessage({ data: "não é json" });
    ws1.onmessage({ data: JSON.stringify({ type: "result", id: 12345, success: true }) }); // ninguém espera
    ws1.resposta(77, null, {}); // sem a mensagem
    assert.deepEqual([status, voltas], [[true], 0]);
    ws1.onclose();
    assert.deepEqual(status, [true, false]);
    for (const [i, espera] of [1000, 2000, 4000, 8000, 15000].entries()) {
      t.mock.timers.tick(espera - 1);
      assert.equal(WsDeMentira.todas.length, 1 + i, `esperando ${espera}`);
      t.mock.timers.tick(1);
      assert.equal(WsDeMentira.todas.length, 2 + i);
      WsDeMentira.todas.at(-1).onclose(); // não abre
    }
    t.mock.timers.tick(15000);
    WsDeMentira.todas.at(-1).onopen();
    assert.deepEqual([status.at(-1), voltas], [true, 1], "voltou: a tela lê de novo");
  });

  it("1.120.0: sem a conexão, um pedido espera a volta por 5 s (esperava até 15), a tela ouve que não foi, e ele não vai depois", async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    WsDeMentira.todas.length = 0;
    const api = new A.Api();
    const status = [];
    api.onStatus((up) => status.push(up));
    WsDeMentira.todas[0].onopen();
    WsDeMentira.todas[0].onclose();
    for (const espera of [1000, 2000, 4000, 8000]) {
      t.mock.timers.tick(espera);
      WsDeMentira.todas.at(-1).onclose(); // a casa fora do ar: não abre
    }
    // a próxima tentativa seria daqui a 15 s: com alguém esperando, ela vem em 1 s
    const n = WsDeMentira.todas.length;
    let ouviu = null;
    const apagar = api.deleteBlock("ideias00001").catch((e) => (ouviu = e));
    const salvar = assert.rejects(api.savePage({ id: "pg000000001", text: "Feira da Ana" }), { code: "disconnected" });
    t.mock.timers.tick(999);
    assert.equal(WsDeMentira.todas.length, n);
    t.mock.timers.tick(1);
    assert.equal(WsDeMentira.todas.length, n + 1);
    // e esta fica sem abrir nem falhar (o endereço que não responde)
    t.mock.timers.tick(3999);
    await Promise.resolve();
    assert.equal(ouviu, null, "4,999 s");
    t.mock.timers.tick(1);
    await apagar;
    await salvar;
    assert.deepEqual([ouviu.code, ouviu.message], ["disconnected", "Sem conexão com o Home Assistant. Tente de novo."]);
    WsDeMentira.todas.at(-1).onopen();
    assert.deepEqual(tipos(WsDeMentira.todas.at(-1)), [], "nem o Apagar bloco nem a folha");
    assert.deepEqual(status, [true, false, true]);
  });

  it("1.121.0: a janela fechou sem salvar com o Salvar ainda na fila: ele não vai quando a conexão abre, e o resto vai", async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    WsDeMentira.todas.length = 0;
    const api = new A.Api();
    WsDeMentira.todas[0].onopen();
    WsDeMentira.todas[0].onclose();
    const bloco = assert.rejects(api.saveBlock({ name: "Feira de sábado" }), { code: "largado" });
    const categoria = assert.rejects(api.saveCategory({ name: "Compras" }), { code: "largado" });
    const folha = api.savePage({ id: "pg000000001", text: "Feira da Ana" });
    t.mock.timers.tick(1000); // a tentativa que demora a abrir
    api.largaSalvar();
    await bloco;
    await categoria;
    const outro = api.saveBlock({ name: "Feira de domingo" });
    t.mock.timers.tick(3000);
    const ws = WsDeMentira.todas[1];
    ws.onopen();
    assert.deepEqual(ws.enviadas.map((m) => [m.type, (m.block || m.page).name || m.page.id]), [["memoria/page/save", "pg000000001"], ["memoria/block/save", "Feira de domingo"]]);
    api.largaSalvar(); // o que já foi não volta
    t.mock.timers.tick(10000); // nem os 5 s dos que saíram fazem nada
    ws.resposta(ws.enviadas[0].id, 1);
    ws.resposta(ws.enviadas[1].id, 2);
    assert.deepEqual([await folha, await outro], [1, 2]);
  });

  it("1.121.0: é o fechar da janela do bloco ou da categoria que larga; uma confirmação aberta por cima, não", () => {
    const m = metodo("willUpdate(changed)");
    const largou = (antes, extra = {}) => {
      let n = 0;
      m.willUpdate.call({ _cache: {}, api: { largaSalvar: () => n++ }, ...extra }, new Map([["_sheet", antes]]));
      return n;
    };
    assert.deepEqual([largou("block"), largou("category"), largou("chat"), largou(null)], [1, 1, 0, 0]);
    assert.equal(largou("block", { _parentSheet: { sheet: "block" } }), 0, "a janela continua embaixo da pergunta");
    m.willUpdate.call({ _cache: {}, api: {} }, new Map([["_sheet", "block"]])); // a prévia, sem conexão nenhuma
  });

  it("1.120.0: a conexão que volta a tempo leva o que esperava, e a resposta não tem os 5 s", async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    WsDeMentira.todas.length = 0;
    const api = new A.Api();
    // antes da primeira conexão, o bootstrap espera o quanto for: a tela diz que está abrindo
    const abrindo = api.bootstrap();
    t.mock.timers.tick(60000);
    const ws1 = WsDeMentira.todas[0];
    ws1.onopen();
    ws1.resposta(ws1.enviadas[0].id, { data: 1 });
    assert.deepEqual(await abrindo, { data: 1 });
    ws1.onclose();
    const salvar = api.savePage({ id: "pg000000001", text: "Feira da Ana" });
    t.mock.timers.tick(1000);
    const ws2 = WsDeMentira.todas[1];
    ws2.onopen();
    assert.deepEqual(tipos(ws2), ["memoria/page/save"]);
    t.mock.timers.tick(20000); // o servidor demora
    ws2.resposta(ws2.enviadas[0].id, { ok: true });
    assert.deepEqual(await salvar, { ok: true });
    assert.equal(WsDeMentira.todas.length, 2);
  });

  it("o app sem o Home Assistant: a tela ouve depois de 3 s (uma queda curta não se nota) e na hora quando ele volta", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    WsDeMentira.todas.length = 0;
    const api = new A.Api();
    const ha = [];
    api.onHa((up) => ha.push(up));
    const diz = (ws, up) => ws.onmessage({ data: JSON.stringify({ type: "ha", up }) });
    const ws1 = WsDeMentira.todas[0];
    ws1.onopen();
    diz(ws1, false);
    t.mock.timers.tick(2999);
    diz(ws1, true);
    t.mock.timers.tick(10000);
    assert.deepEqual(ha, []);
    diz(ws1, false);
    t.mock.timers.tick(3000);
    assert.deepEqual(ha, [false]);
    // o app caiu junto: voltou sem ele, nada novo; voltou com ele, a tela ouve um segundo depois
    ws1.onclose();
    t.mock.timers.tick(1000);
    const ws2 = WsDeMentira.todas[1];
    ws2.onopen();
    diz(ws2, false);
    t.mock.timers.tick(5000);
    assert.deepEqual(ha, [false]);
    ws2.onclose();
    t.mock.timers.tick(1000);
    WsDeMentira.todas[2].onopen();
    t.mock.timers.tick(1000);
    assert.deepEqual(ha, [false, true]);
  });

  it("o que houve com o arquivo dos dados (não abriu, o disco cheio): a tela ouve, e cada conexão começa sem recado", async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    WsDeMentira.todas.length = 0;
    const api = new A.Api();
    const ouviu = [];
    api.onDados((d) => ouviu.push(d));
    const ws1 = WsDeMentira.todas[0];
    ws1.onopen();
    const recado = { voltou: "2026-12-23T01:10:00.000Z", nao_abriu: false, falha: "" };
    ws1.onmessage({ data: JSON.stringify({ type: "dados", ...recado }) });
    const semResposta = assert.rejects(api.dadosEntendi()); // a conexão cai antes da resposta
    assert.equal(ws1.enviadas.at(-1).type, "memoria/dados/entendi");
    ws1.onclose();
    t.mock.timers.tick(1000);
    WsDeMentira.todas[1].onopen();
    assert.deepEqual(ouviu, [null, recado, null]);
    await semResposta;
  });

  it("as inscrições: começam ao abrir, recebem os eventos, voltam depois de cair e saem", async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    WsDeMentira.todas.length = 0;
    const api = new A.Api();
    const ws1 = WsDeMentira.todas[0];
    const eventos = [];
    const pronta = api.subscribe((ev) => eventos.push(ev));
    ws1.onopen();
    const sub = ws1.enviadas[0];
    assert.equal(sub.type, "memoria/subscribe");
    ws1.resposta(sub.id, null);
    const sair = await pronta;
    ws1.onmessage({ data: JSON.stringify({ type: "event", id: sub.id, event: { kind: "page" } }) });
    ws1.onmessage({ data: JSON.stringify({ type: "event", id: 4242, event: { kind: "outra" } }) });
    assert.deepEqual(eventos, [{ kind: "page" }]);
    // caiu: a inscrição não é recusada, volta sozinha
    ws1.onclose();
    t.mock.timers.tick(1000);
    const ws2 = WsDeMentira.todas[1];
    ws2.onopen();
    const sub2 = ws2.enviadas[0];
    assert.equal(sub2.type, "memoria/subscribe");
    ws2.resposta(sub2.id, null);
    ws2.onmessage({ data: JSON.stringify({ type: "event", id: sub2.id, event: { kind: "marks" } }) });
    assert.deepEqual(eventos, [{ kind: "page" }, { kind: "marks" }]);
    await sair();
    assert.deepEqual(ws2.enviadas.at(-1), { type: "unsubscribe_events", subscription: sub2.id, id: ws2.enviadas.at(-1).id });
    ws2.resposta(ws2.enviadas.at(-1).id, null, { message: "já saiu" });
    // uma inscrição recusada pelo servidor
    const recusada = api.subscribe(() => {});
    const sub3 = ws2.enviadas.at(-1);
    ws2.resposta(sub3.id, null, { message: "não pode", code: "unauthorized" });
    await assert.rejects(recusada, /não pode/);
    // sair com a conexão fechada: nada vai
    const quarta = api.subscribe(() => {});
    ws2.resposta(ws2.enviadas.at(-1).id, null);
    const sair4 = await quarta;
    ws2.onclose();
    const n = ws2.enviadas.length;
    await sair4();
    assert.equal(ws2.enviadas.length, n);
    // inscrita antes de abrir: começa ao abrir; sai antes de ter id
    t.mock.timers.tick(2000);
    const ws3 = WsDeMentira.todas[2];
    const cedo = api.conn.subscribeMessage(() => {}, { type: "memoria/subscribe" });
    ws3.onopen();
    ws3.resposta(ws3.enviadas.at(-1).id, null);
    await (await cedo)();
  });

  it("cada pedido da tela vai com o tipo e os campos dele", async () => {
    WsDeMentira.todas.length = 0;
    const api = new A.Api();
    const ws = WsDeMentira.todas[0];
    ws.onopen();
    const chamadas = [
      [() => api.memoriaIa("add", { texto: "O café é o azul" }), { type: "memoria/memoria_ia/add", texto: "O café é o azul" }],
      [() => api.memoriaIa("get"), { type: "memoria/memoria_ia/get" }],
      [() => api.savePage({ id: "p" }), { type: "memoria/page/save", page: { id: "p" } }],
      [() => api.deletePage("p"), { type: "memoria/page/delete", page_id: "p" }],
      [() => api.checkLine("p", 2, "Carvão", true), { type: "memoria/page/check", page_id: "p", n: 2, text: "Carvão", done: true }],
      [() => api.saveBlock({ name: "Ana" }), { type: "memoria/block/save", block: { name: "Ana" } }],
      [() => api.deleteBlock("b"), { type: "memoria/block/delete", block_id: "b" }],
      [() => api.restoreBlock("b"), { type: "memoria/block/restore", block_id: "b" }],
      [() => api.apagados(), { type: "memoria/apagados/list" }],
      [() => api.voltaApagado("p"), { type: "memoria/apagados/voltar", item_id: "p" }],
      [() => api.versoesDaFolha("p"), { type: "memoria/page/versoes", page_id: "p" }],
      [() => api.voltarFolha("p", 5), { type: "memoria/page/voltar", page_id: "p", em: 5 }],
      [() => api.markLine("p", "2026-11-08T09:00", "Carvão", false), { type: "memoria/marks/save", page_id: "p", at: "2026-11-08T09:00", line: "Carvão", marked: false }],
      [() => api.rooms(), { type: "memoria/rooms/get" }],
      [() => api.rooms(true), { type: "memoria/rooms/refresh" }],
      [() => api.saveCategory({ name: "Casa" }), { type: "memoria/category/save", category: { name: "Casa" } }],
      [() => api.deleteCategory("c"), { type: "memoria/category/delete", category_id: "c" }],
      [() => api.aiStatus(), { type: "memoria/ai/status" }],
      [() => api.usage(), { type: "memoria/usage" }],
      [() => api.voiceStatus(), { type: "memoria/voice/status" }],
      [() => api.voiceStatus(true), { type: "memoria/voice/status", fresh: true }],
      [() => api.chat([{ role: "user", text: "oi" }], {}), { type: "memoria/ai/chat", messages: [{ role: "user", text: "oi" }], context: {} }],
      [() => api.saveSettings({ app: { hand: true } }), { type: "memoria/settings/save", app: { hand: true } }],
      [() => api.versions(), { type: "memoria/versions/list" }],
      [() => api.restoreVersion("v1"), { type: "memoria/versions/restore", name: "v1" }],
      [() => api.backups(), { type: "memoria/backups/list" }],
      [() => api.createBackup(), { type: "memoria/backups/create" }],
      [() => api.restoreBackup("b1"), { type: "memoria/backups/restore", name: "b1" }],
      [() => api.eraseAll(), { type: "memoria/data/erase" }],
    ];
    for (const [chama, esperado] of chamadas) {
      const p = chama();
      const { id, ...msg } = ws.enviadas.at(-1);
      assert.deepEqual(msg, esperado);
      ws.resposta(id, "ok");
      assert.equal(await p, "ok");
    }
    assert.equal(api.reportUrl("categoria=c&tema=claro"), "http://casa.local:8123/api/hassio_ingress/abc/relatorio?categoria=c&tema=claro");
    assert.equal(api.exportUrl("csv"), "http://casa.local:8123/api/hassio_ingress/abc/api/export/csv");
  });

  it("os pedidos por HTTP: a resposta, o erro com o porquê e a resposta que não é JSON", async () => {
    WsDeMentira.todas.length = 0;
    const api = new A.Api();
    const pcm = new Int16Array([1, 2, 3, 4]).subarray(1, 3);
    respostas.push({ status: 200, body: { text: "Feira da Ana" } }, { status: 503, body: { error: "Sem fala para texto", code: "no_stt" } }, { status: 500 });
    assert.deepEqual(await api.voiceText(pcm), { text: "Feira da Ana" });
    assert.equal(pedidos.at(-1).op.body.byteLength, 4, "só o pedaço do áudio");
    await assert.rejects(api.voiceText(pcm), { message: "Sem fala para texto", code: "no_stt" });
    // 1.119.0: sem o porquê do servidor, a frase da família (antes, «Erro 500»)
    const SEM_APP = { message: "O MemorIA não respondeu. Espere um pouco e tente de novo." };
    await assert.rejects(api.voiceText(pcm), SEM_APP);
    const foto = [{ data: "eA==", mime: "image/png" }];
    respostas.push({ status: 200, body: { reply: "oi" } }, { status: 400, body: { error: "Um dos arquivos não abriu.", code: "invalid_format" } }, { status: 502 });
    assert.deepEqual(await api.chat([], {}, foto), { reply: "oi" });
    assert.equal(pedidos.at(-1).url, "http://casa.local:8123/api/hassio_ingress/abc/api/chat");
    await assert.rejects(api.chat([], {}, foto), { code: "invalid_format" });
    await assert.rejects(api.chat([], {}, foto), SEM_APP);
    respostas.push({ status: 200, body: { ok: true } }, { status: 400, body: { error: "Arquivo inválido" } }, { status: 413 });
    assert.deepEqual(await api.importFile({ name: "memória.zip" }), { ok: true });
    assert.equal(pedidos.at(-1).op.headers["x-file-name"], "mem%C3%B3ria.zip");
    await assert.rejects(api.importFile({}), { message: "Arquivo inválido" });
    await assert.rejects(api.importFile({ name: "x" }), { message: "O arquivo é grande demais. Escolha um menor.", code: "too_big" });
    respostas.push({ status: 200, body: { text: "lido" } }, { status: 400, body: { error: "Use uma foto", code: "invalid_format" } }, { status: 502 });
    assert.deepEqual(await api.extract({ text: "Reunião" }), { text: "lido" });
    await assert.rejects(api.extract({ images: foto }), { code: "invalid_format" });
    await assert.rejects(api.extract({}), SEM_APP);
    // a sessão do Home Assistant que expirou, e a rede que caiu (o texto do navegador nunca vai para a tela)
    // 1.121.0: também com o 403 e com a página de entrar no lugar da resposta (antes, um «importado» sem nada)
    respostas.push({ status: 401 }, { status: 403 }, { status: 200 }, new TypeError("Failed to fetch"));
    for (let i = 0; i < 3; i++) await assert.rejects(api.importFile({ name: "x" }), { message: "A sessão do Home Assistant expirou. Recarregue a página.", code: "sessao" });
    await assert.rejects(api.voiceText(pcm), { message: "Sem conexão com o Home Assistant. Tente de novo.", code: "disconnected" });
  });

  it("o Home Assistant em volta: o tema, a vibração e abrir um caminho", () => {
    delete globalThis.parent;
    globalThis.parent = globalThis; // fora do Home Assistant
    assert.equal(A.parentHass(), null);
    globalThis.temaDaPagina = "light";
    assert.equal(A.detectDark(), false, "a prévia diz o tema");
    globalThis.temaDaPagina = null;
    assert.equal(A.detectDark(), true, "o sistema (o matchMedia de mentira diz escuro)");
    let aberto = null;
    globalThis.open = (p, alvo) => (aberto = [p, alvo]);
    const fora = A.appEnv();
    assert.equal(fora.topbar, true);
    fora.haptic("light");
    fora.openInHA("/config");
    assert.deepEqual(aberto, ["/config", "_top"]);
    // dentro do Home Assistant (a mesma origem)
    const avisos = [];
    const pai = {
      document: { querySelector: () => ({ hass: { themes: { darkMode: false } } }) },
      CustomEvent: class {
        constructor(tipo, o) {
          this.tipo = tipo;
          this.detail = o.detail;
        }
      },
      dispatchEvent: (e) => avisos.push([e.tipo, e.detail]),
      history: { pushState: (s, t, p) => avisos.push(["push", p]) },
    };
    globalThis.parent = pai;
    assert.deepEqual(A.parentHass(), { themes: { darkMode: false } });
    assert.equal(A.detectDark(), false);
    const dentro = A.appEnv();
    assert.equal(dentro.topbar, false);
    dentro.haptic("success");
    dentro.openInHA("/memoria/agora");
    assert.deepEqual(avisos, [["haptic", "success"], ["push", "/memoria/agora"], ["location-changed", { replace: false }]]);
    // 1.121.0: na janela de cadastro do CorrerIA, o Home Assistant é a janela de cima (a de fora é a do CorrerIA)
    avisos.length = 0;
    globalThis.top = pai;
    globalThis.parent = { document: { querySelector: () => null }, dispatchEvent: () => avisos.push("no CorrerIA"), history: { pushState: () => avisos.push("no CorrerIA") } };
    const noCorreria = A.appEnv();
    noCorreria.haptic("light");
    noCorreria.openInHA("/config");
    assert.deepEqual(avisos, [["haptic", "light"], ["push", "/config"], ["location-changed", { replace: false }]]);
    delete globalThis.top;
    // outra origem: nada quebra, e o caminho abre por cima
    globalThis.parent = {
      get document() {
        throw new Error("outra origem");
      },
      dispatchEvent() {
        throw new Error("outra origem");
      },
    };
    assert.equal(A.parentHass(), null);
    globalThis.temaDaPagina = "dark";
    assert.equal(A.detectDark(), true);
    dentro.haptic("light");
    dentro.openInHA("/config");
    assert.deepEqual(aberto, ["/config", "_top"]);
    globalThis.parent = { document: { querySelector: () => null } };
    assert.equal(A.parentHass(), null);
    globalThis.parent = { document: null };
    A.appEnv().openInHA("/x");
    assert.deepEqual(aberto, ["/x", "_top"]);
  });

  it("1.120.0: quem administra o Home Assistant: a pessoa da página em volta ou, dentro do CorrerIA, da de cima; sem saber, sim", () => {
    const ha = (user) => ({ document: { querySelector: () => ({ hass: { themes: { darkMode: true }, user } }) } });
    const semHA = { document: { querySelector: () => null } }; // a tela do CorrerIA
    const longe = {
      get document() {
        throw new Error("outra origem");
      },
    };
    const diz = (parent, top) => {
      Object.assign(globalThis, { parent, top });
      return A.administra();
    };
    assert.equal(diz(ha({ name: "Ana", is_admin: true })), true);
    assert.equal(diz(ha({ name: "Beto", is_admin: false })), false);
    assert.equal(diz(semHA, ha({ name: "Beto", is_admin: false })), false, "numa janela do CorrerIA");
    assert.equal(A.detectDark(), true, "e o claro ou escuro dele");
    assert.equal(diz(longe, ha({ is_admin: false })), false);
    for (const [quem, parent, top] of [
      ["fora do Home Assistant", globalThis, globalThis],
      ["o Home Assistant que ainda não disse quem é", ha(undefined)],
      ["sem o is_admin", ha({ name: "Ana" })],
      ["outra origem", longe, longe],
      ["só o CorrerIA", semHA, semHA],
    ])
      assert.equal(diz(parent, top), true, quem);
    delete globalThis.top;
    globalThis.parent = globalThis;
  });
});

// ---------- memoria-app.js

describe("revisão: o Enter de quem ainda compõe a palavra (o teclado do celular, o japonês) não salva", () => {
  it("enterKey: só o Enter de verdade", () => {
    assert.equal(enterKey({ key: "Enter" }), true);
    assert.equal(enterKey({ key: "Enter", isComposing: true }), false);
    assert.equal(enterKey({ key: "Enter", keyCode: 229 }), false);
    assert.equal(enterKey({ key: "a" }), false);
  });
  it("todo ouvinte de Enter da tela passa pelo enterKey", () => {
    assert.doesNotMatch(appSrc, /e\.key\s*[!=]==\s*"Enter"/);
    assert.ok((appSrc.match(/enterKey\(e\)/g) || []).length >= 8); // 1.121.1: sem o campo da categoria nova na janela do bloco
  });
});

describe("revisão: o Novo bloco salvando não salva duas vezes", () => {
  const casaDeMentira = (saveBlock) => {
    const ditos = [];
    const app = {
      _form: { name: "Remédios da Ana", color: "azul", paper: "pautado", periods: [], times: ["08:00"], dur: 0, category: "", owner: "" },
      _sheet: "block",
      janela: false,
      _setForm(x) {
        this._form = { ...this._form, ...x };
      },
      _block: () => null,
      _roomsOn: () => false,
      _equipsOn: () => false,
      _invRooms: () => [],
      _invItems: () => [],
      _cats: () => [],
      api: { saveBlock },
      _janelaSalvou() {},
      async _closeSheet() {
        this._sheet = null;
      },
      _onEvent() {},
      _haptic() {},
      _openPage: (id) => ditos.push(`abriu ${id}`),
      _showToast: (m) => ditos.push(m),
    };
    return { app, ditos };
  };

  it("o segundo toque (o Enter, o F4) enquanto o primeiro salva não cria outro bloco; o botão fica inativo", async () => {
    const m = metodo("async _saveBlockSheet(extra = {}, outro = false)");
    let solta;
    const blocos = [];
    const { app, ditos } = casaDeMentira(async (b) => {
      blocos.push(b);
      await new Promise((r) => (solta = r));
      return { ...b, id: "remedios001" };
    });
    const um = m._saveBlockSheet.call(app);
    const dois = m._saveBlockSheet.call(app);
    assert.equal(app._form.busy, true);
    await dois;
    solta();
    await um;
    assert.equal(blocos.length, 1);
    assert.deepEqual(ditos, ["abriu remedios001"]);
    assert.match(appSrc, /<button class="btn primary" \?disabled=\$\{f\.busy\} @click=\$\{\(\) => this\._saveBlockSheet\(\)\}>/);
  });

  it("deu erro: o botão volta, e dá para tentar de novo", async () => {
    const m = metodo("async _saveBlockSheet(extra = {}, outro = false)");
    let falha = true;
    const { app, ditos } = casaDeMentira(async (b) => {
      if (falha) throw new Error("Sem conexão com o Home Assistant. Tente de novo.");
      return { ...b, id: "remedios001" };
    });
    await m._saveBlockSheet.call(app);
    assert.equal(app._form.busy, false);
    assert.deepEqual(ditos, ["Não consegui salvar o bloco: Sem conexão com o Home Assistant. Tente de novo."]);
    falha = false;
    await m._saveBlockSheet.call(app);
    assert.equal(ditos.at(-1), "abriu remedios001");
    // a janela fechou enquanto salvava: o erro não mexe no formulário de outra janela
    const { app: outra } = casaDeMentira(async () => {
      outra._sheet = "category";
      throw new Error("x");
    });
    await m._saveBlockSheet.call(outra);
    assert.equal(outra._form.busy, true);
  });
});

describe("1.119.0: os ajustes do mesmo bloco em dois aparelhos", () => {
  const bloco = { id: "receitas001", name: "Receitas", color: "azul", paper: "pautado", periods: ["noite"], times: [], owner: "Ana", nb: true };
  const salvar = async (mudou, agora = bloco, extra) => {
    const enviados = [];
    const { app } = { app: {
      _form: { id: bloco.id, de: bloco, name: "Receitas", color: "azul", paper: "pautado", periods: ["noite"], times: [], dur: 0, category: "", owner: "Ana", archived: false, nb: true, nbAuto: false, rooms: [], equips: [], ...mudou },
      _sheet: "block",
      _setForm(x) { this._form = { ...this._form, ...x }; },
      _block: () => agora, _roomsOn: () => true, _equipsOn: () => true, _invRooms: () => [1], _invItems: () => [1], _cats: () => [],
      api: { saveBlock: async (b) => (enviados.push(b), { ...agora, ...b }) },
      _janelaSalvou() {}, async _closeSheet() {}, _onEvent() {}, _haptic() {}, _afterArchive() {}, _nbMandar() {}, _showToast() {},
    } };
    await metodo("async _saveBlockSheet(extra = {}, outro = false)")._saveBlockSheet.call(app, extra);
    return enviados[0];
  };

  it("vai só o que mudou desde que a janela abriu: a cor que o Beto trocou no meio, no outro aparelho, fica", async () => {
    assert.deepEqual(await salvar({ name: "Receitas da Ana" }, { ...bloco, color: "verde", owner: "" }), { id: "receitas001", name: "Receitas da Ana" });
    assert.deepEqual(await salvar({ periods: [], owner: "", rooms: ["r1"] }), { id: "receitas001", periods: [], owner: "", rooms: ["r1"] }, "o que foi esvaziado vai");
    assert.deepEqual(await salvar({}), { id: "receitas001" }, "nada mudou");
  });

  it("arquivado ou com o Gemini Notebook desligado no outro aparelho: Salvar aqui não desfaz", async () => {
    assert.deepEqual(await salvar({ color: "rosa" }, { ...bloco, archived: 5, nb: undefined }), { id: "receitas001", color: "rosa" });
    assert.deepEqual(await salvar({ archived: true, nb: false }), { id: "receitas001", archived: true, nb: false });
    assert.deepEqual(await salvar({ nbAuto: true }), { id: "receitas001", nb_auto: true });
  });
});

describe("1.102.0: Adicionar e abrir outro, no Novo bloco", () => {
  it("cria o bloco e a janela fica, limpa, com a mesma categoria, de quem é e o papel; a folha do bloco não abre", async () => {
    const m = metodo("async _saveBlockSheet(extra = {}, outro = false)");
    const ditos = [], abertos = [];
    const app = {
      _form: { name: "Receitas da Ana", color: "azul", paper: "quadriculado", periods: [], times: [], dur: 0, category: "c1", owner: "Ana" },
      _sheet: "block",
      janela: false,
      _setForm(x) { this._form = { ...this._form, ...x }; },
      _block: () => null, _roomsOn: () => false, _equipsOn: () => false, _invRooms: () => [], _invItems: () => [], _cats: () => [],
      api: { saveBlock: async (b) => ({ ...b, id: "receitas001" }) },
      _janelaSalvou: () => ditos.push("janelaSalvou"),
      async _closeSheet() { ditos.push("fechou"); },
      _onEvent: (e) => ditos.push(`novo ${e.block.id}`),
      _haptic() {},
      _openPage: (id) => ditos.push(`abriu ${id}`),
      _openBlockSheet(b) { abertos.push(b); this._form = { name: "", color: "verde", paper: "pautado", category: "", owner: "" }; },
      _abriuOutro: metodo("_abriuOutro(nome)")._abriuOutro,
      _janelaAdicionou: (n) => ditos.push(`adicionado ${n}`),
      _guardaAbriu: () => ditos.push("guarda"),
      updateComplete: Promise.resolve(),
      renderRoot: { querySelector: () => ({ scrollTop: 40 }) },
      _showToast: (msg) => ditos.push(msg),
    };
    await m._saveBlockSheet.call(app, {}, true);
    assert.deepEqual(abertos, [null]);
    assert.deepEqual([app._form.name, app._form.category, app._form.owner, app._form.paper, app._form.color], ["", "c1", "Ana", "quadriculado", "verde"]);
    assert.deepEqual(ditos, ["novo receitas001", "adicionado Receitas da Ana", "guarda", "Adicionado. Pode adicionar o próximo."]);
  });

  it("o botão só no bloco novo (1.103.0: também na janela de outro app, menos na que segue para a folha), com contorno, antes do Adicionar", () => {
    assert.match(appSrc, /\$\{f\.id \|\| \(this\._janelaEst && this\._janelaEst\.depois === "folha"\)\n\s+\? nothing\n\s+: html`<button class="btn outline outro" \?disabled=\$\{f\.busy\} @click=\$\{\(\) => this\._saveBlockSheet\(\{\}, true\)\}>\$\{icon\("plus"\)\}Adicionar e abrir outro<\/button>`\}\n\s+<button class="btn primary"/);
  });
});

describe("revisão: escrevendo, a folha que outro aparelho mudou", () => {
  const tela = (texto) => {
    const app = {
      _data: { pages: [] },
      _dropped: new Set(),
      _base: new Map([["pg000000002", 100]]),
      _sujas: new Set(["pg000000002"]),
      postas: [],
      _page: () => ({ id: "pg000000002", text: texto, times: [], updated: 100 }),
      _isDirty(id) {
        return this._sujas.has(id);
      },
      _putPage(p) {
        this.postas.push(p);
      },
      // 1.119.0 (salvar.js): a base e o texto de onde o próximo salvar parte; a folha de lá, na tela
      _confirma(p) {
        this._base.set(p.id, p.updated);
      },
      _poeFolha(p) {
        this._putPage(p);
      },
      _tick() {},
    };
    return app;
  };

  it("só os horários (o texto igual): a base passa a ser a do servidor, e o próximo salvar não é conflito", () => {
    const m = metodo("_onEvent(ev)");
    const app = tela("Churrasco do Beto");
    m._onEvent.call(app, { kind: "page", page: { id: "pg000000002", text: "Churrasco do Beto", times: ["09:00"], updated: 200 } });
    assert.equal(app._base.get("pg000000002"), 200);
    assert.deepEqual(app.postas, [{ id: "pg000000002", text: "Churrasco do Beto", times: ["09:00"], updated: 200 }]);
  });

  it("o texto mudou lá: fica o daqui, com os horários de lá, e a base de antes (o salvar junta os dois: salvar.test.mjs)", () => {
    const m = metodo("_onEvent(ev)");
    const app = tela("Churrasco do Beto e da Ana");
    m._onEvent.call(app, { kind: "page", page: { id: "pg000000002", text: "Churrasco", times: ["10:00"], block: "ideias00001", updated: 300 } });
    assert.equal(app._base.get("pg000000002"), 100);
    assert.deepEqual(app.postas, [{ id: "pg000000002", text: "Churrasco do Beto e da Ana", times: ["10:00"], block: "ideias00001", updated: 300 }]);
    // sem escrever: a de lá, inteira
    app._sujas.clear();
    m._onEvent.call(app, { kind: "page", page: { id: "pg000000002", text: "Churrasco", updated: 400 } });
    assert.equal(app._base.get("pg000000002"), 400);
    assert.equal(app.postas.at(-1).text, "Churrasco");
  });
});

describe("revisão: Marcar no Agora manda só a linha que mudou", () => {
  const folha = { id: "pg000000002", text: "Churrasco do Beto\n☐ Carvão\n[ ] Sal   grosso\nsem caixa" };
  const tela = (markLine) => {
    const ditos = [];
    const app = {
      _data: { marks: { pg000000002: { at: "2026-11-08T09:00", lines: ["Carvão"] } } },
      _occ: () => "2026-11-08T09:00",
      _marksOf(id) {
        const m = this._data.marks[id];
        return new Set(m ? m.lines : []);
      },
      _haptic() {},
      _showToast: (m) => ditos.push(m),
      api: { markLine },
    };
    return { app, ditos };
  };

  it("marcar e desmarcar: a linha e se marcou; a tela já mostra antes da resposta", async () => {
    const m = metodo("async _markLine(page, n)");
    const enviados = [];
    const { app } = tela(async (...a) => enviados.push(a));
    await m._markLine.call(app, folha, 2);
    assert.deepEqual(app._data.marks.pg000000002.lines, ["Carvão", "Sal grosso"]);
    await m._markLine.call(app, folha, 1);
    await m._markLine.call(app, folha, 2);
    assert.equal(app._data.marks.pg000000002, undefined, "nenhuma marcada");
    assert.deepEqual(enviados, [
      ["pg000000002", "2026-11-08T09:00", "Sal grosso", true],
      ["pg000000002", "2026-11-08T09:00", "Carvão", false],
      ["pg000000002", "2026-11-08T09:00", "Sal grosso", false],
    ]);
    await m._markLine.call(app, folha, 3); // a linha sem caixa
    await m._markLine.call(app, folha, 9); // nem existe
    assert.equal(enviados.length, 3);
    assert.doesNotMatch(appSrc, /this\.api\.saveMarks\(/, "a tela não manda mais o conjunto inteiro");
  });

  it("deu erro: as marcas voltam como estavam, e a tela diz", async () => {
    const m = metodo("async _markLine(page, n)");
    const { app, ditos } = tela(async () => {
      throw new Error("Sem conexão com o Home Assistant. Tente de novo.");
    });
    await m._markLine.call(app, folha, 2);
    assert.deepEqual(app._data.marks.pg000000002.lines, ["Carvão"]);
    assert.deepEqual(ditos, ["Não consegui marcar: Sem conexão com o Home Assistant. Tente de novo."]);
  });
});

describe("1.103.0: Adicionar e abrir outro também na Nova categoria, no Adicionar link e na janela de outro app", () => {
  // o dono: "Cadê os adicionar e abrir outra? Tem um monte de lugar faltando"
  const base = (ditos, abertos) => ({
    _form: { id: null, name: "Estudos", color: "azul", inactive: false },
    _sheet: "category",
    janela: false,
    _setForm(x) { this._form = { ...this._form, ...x }; },
    _recusar: (c) => ditos.push(`recusou ${c}`),
    api: { saveCategory: async (c) => ({ ...c, id: "cat9" }) },
    _putCategory: (c) => ditos.push(`categoria ${c.id}`),
    _janelaSalvou: (n) => ditos.push(`salvo ${n}`),
    _closeSheet: () => ditos.push("fechou"),
    _openCategorySheet(c) { abertos.push(c); this._form = { id: null, name: "", color: "verde", inactive: false }; },
    _abriuOutro: metodo("_abriuOutro(nome)")._abriuOutro,
    _janelaAdicionou: (n) => ditos.push(`adicionado ${n}`),
    _guardaAbriu: () => ditos.push("guarda"),
    _haptic() {},
    updateComplete: Promise.resolve(),
    renderRoot: { querySelector: () => ({ scrollTop: 40 }) },
    _showToast: (msg) => ditos.push(msg),
  });

  it("a Nova categoria grava e a janela fica, limpa, com a próxima cor livre", async () => {
    const m = metodo("async _saveCategorySheet(outro = false)");
    const ditos = [], abertos = [];
    const app = base(ditos, abertos);
    await m._saveCategorySheet.call(app, true);
    assert.deepEqual(abertos, [null]);
    assert.deepEqual([app._form.name, app._form.color], ["", "verde"]);
    assert.deepEqual(ditos, ["categoria cat9", "adicionado Estudos", "guarda", "Adicionado. Pode adicionar o próximo."]);
  });

  it("o Adicionar de sempre fecha a janela; o nome vazio é recusado e nada grava", async () => {
    const m = metodo("async _saveCategorySheet(outro = false)");
    let ditos = [], abertos = [];
    await m._saveCategorySheet.call(base(ditos, abertos));
    assert.deepEqual(ditos, ["categoria cat9", "salvo Estudos", "fechou", "Categoria criada"]);
    ditos = [];
    const vazio = base(ditos, abertos);
    vazio._form.name = "  ";
    await m._saveCategorySheet.call(vazio, true);
    assert.deepEqual(ditos, ["recusou name"]);
  });

  it("os botões: na categoria nova e no Adicionar link, com contorno, antes do Adicionar verde", () => {
    assert.match(appSrc, /\$\{f\.id \? nothing : html`<button class="btn outline outro" \?disabled=\$\{f\.busy\} @click=\$\{\(\) => this\._saveCategorySheet\(true\)\}>\$\{icon\("plus"\)\}Adicionar e abrir outro<\/button>`\}\n\s+<button class="btn primary"/);
    // 1.121.0: sempre ligados; sem o link, a janela diz o que falta (o _recusar)
    assert.match(appSrc, /<button class="btn outline outro" @click=\$\{\(\) => this\._addLink\(true\)\}>\$\{icon\("plus"\)\}Adicionar e abrir outro<\/button>\n\s+<button class="btn primary"/);
    assert.match(appSrc, /if \(outro\) \{\n[^\n]*\n\s+this\._setForm\(\{ url: "", name: "", error: "" \}\);\n\s+return this\._abriuOutro\(""\);/);
  });

  it("na janela de outro app, cada um gravado avisa adicionado (a janela fica); fora dela, nada", () => {
    assert.match(appSrc, /_janelaAdicionou\(nome\) \{\n\s+if \(!this\.janela\) return;\n\s+avisar\(\{ novo: "adicionado", tipo: this\.janela\.tipo,/);
  });
});

describe("1.119.0: a Nova folha não perde o texto", () => {
  const nova = (form) => {
    const criadas = [];
    const a = { _sheet: "new", _guarda: {}, _form: { target: "b1", step: "text", text: "", images: [], result: "", ...form }, _createFromText: (x) => criadas.push(x), criadas };
    for (const nome of ["_textoDaNova()", "_salvarNova()"]) Object.assign(a, metodo(nome));
    const mudou = metodo("_mudou()");
    Object.setPrototypeOf(mudou, { _mudou: () => "a conta das outras janelas" });
    return Object.assign(a, { _mudou: mudou._mudou });
  };

  it("o texto colado ou corrigido conta como mudança (a pergunta ao fechar); o bloco escolhido e as fotos, não", () => {
    assert.equal(nova({})._mudou(), false);
    assert.equal(nova({ step: "pick", target: "b2", images: [{ data: "AQ==" }], provider: "IA", note: "x" })._mudou(), false);
    assert.equal(nova({ text: "  \n" })._mudou(), false);
    for (const f of [{ text: "Reunião" }, { step: "pick", text: "Reunião" }, { step: "loading", text: "Reunião" }, { step: "review", result: "Lista" }, { step: "escrever", result: "Lista" }]) assert.equal(nova(f)._mudou(), true, JSON.stringify(f));
    const outra = nova({});
    outra._sheet = "block";
    assert.equal(outra._mudou(), "a conta das outras janelas");
    assert.match(appSrc, /pagemenu: "_savePageMenu", new: "_salvarNova" \}\[sheet\]/);
  });

  it("o Salvar da pergunta cria a folha com o texto do passo: o corrigido ou, sem ele, o colado; a leitura no meio não vale mais", () => {
    for (const [f, texto] of [[{ text: "Colado", result: "Corrigido" }, "Corrigido"], [{ text: "Colado", step: "loading" }, "Colado"]]) {
      const a = nova(f);
      a._importToken = 7;
      a._salvarNova();
      assert.deepEqual([a.criadas, a._importToken], [[texto], 0]);
    }
    // colar outra mensagem não deixa para trás o que a IA fez da de antes
    assert.match(appSrc, /this\._setForm\(\{ text: e\.target\.value, result: "", error: null \}\)/);
    assert.match(appSrc, /this\._setForm\(\{ text: t, result: "", error: null \}\)/);
  });

  it("a mensagem que não coube na IA (ou a IA que não respondeu) fica inteira na revisão, com o motivo", async () => {
    const comprida = "Reunião sexta 10h\n".repeat(2000);
    for (const [err, note] of [
      [Object.assign(new Error("Mensagem grande demais para a IA. Ela fica como veio."), { code: "grande" }), "Mensagem grande demais para a IA. Ela fica como veio."],
      [new Error("timeout"), "A IA não respondeu, então mantive o texto como veio."],
    ]) {
      const a = nova({ text: comprida });
      Object.assign(a, { _setForm: (x) => Object.assign(a._form, x), api: { extract: async () => { throw err; } } }, metodo("async _runExtract({ text, images, appending = false })"));
      await a._runExtract({ text: comprida });
      assert.deepEqual([a._form.step, a._form.result, a._form.note, a._form.provider], ["review", comprida.trim(), note, "local"]);
    }
  });

  it("a mensagem é organizada, e as fotos, lidas: a linha de quem fez diz a palavra certa", () => {
    assert.match(appSrc, /const leu = f\.images && f\.images\.length \? "Lido" : "Organizado";/);
    assert.match(appSrc, /f\.provider === "local" \? "Texto original\." : f\.provider \? `\$\{leu\} por \$\{f\.provider\}\.` : ""/);
  });
});

describe("1.103.3: Adicionar e abrir outro também no Escrever e no Revisar folha", () => {
  // o dono: "Já falei 200x que vale pra tudo"
  const comFolha = (cabeca) => {
    const i = appSrc.indexOf(`\n  ${cabeca} {\n`);
    assert.ok(i > 0, cabeca);
    const fim = appSrc.indexOf("\n  }\n", i);
    const corpo = appSrc.slice(i + 1, fim + 4);
    const firstLine = (t) => String(t).split("\n")[0];
    return new Function("firstLine", "linksToText", "newId", "history", `return ({${corpo}});`)(firstLine, (t) => t, () => "pg000000009", { state: null });
  };
  const app = (step, ditos) => ({
    _form: { target: "b1", step, text: "x", result: "Lista da Ana\nleite", images: [{}], provider: "ia", busy: false },
    janela: false,
    _block: () => ({ id: "b1" }),
    _setForm(x) { this._form = { ...this._form, ...x }; },
    _putPage(p) {
      this.folha = p;
      ditos.push(`folha ${p.text.split("\n")[0]}`);
    },
    _page() {
      return this.folha;
    },
    _queueSave: () => ditos.push("salvar"),
    _releaseImages: () => ditos.push("soltou"),
    _abriuOutro: (n) => ditos.push(`outro ${n}`),
    _closeSheet: () => ditos.push("fechou"),
    _openPage: () => ditos.push("abriu a folha"),
    _haptic() {},
    _showToast: (m) => ditos.push(m),
  });

  it("o Escrever grava a folha e continua no Escrever, limpo, no mesmo bloco; a janela não fecha", () => {
    const ditos = [], a = app("escrever", ditos);
    Object.assign(a, comFolha("_outroFolha(texto)"));
    comFolha("_createFromText(text, outro = false)")._createFromText.call(a, a._form.result, true);
    assert.deepEqual(ditos, ["folha Lista da Ana", "salvar", "soltou", "outro Lista da Ana"]);
    assert.equal(a._form.step, "escrever");
    assert.equal(a._form.result, "");
    assert.equal(a._form.target, "b1");
    assert.deepEqual(a._form.images, []);
  });

  it("o Revisar folha (o que a IA leu) grava e volta às opções, limpo; sem o outro, fecha e abre a folha como antes", () => {
    const ditos = [], a = app("review", ditos);
    Object.assign(a, comFolha("_outroFolha(texto)"));
    comFolha("_createFromText(text, outro = false)")._createFromText.call(a, a._form.result, true);
    assert.equal(a._form.step, "pick");
    assert.equal(a._form.provider, null);
    const d2 = [], b = app("review", d2);
    comFolha("_createFromText(text, outro = false)")._createFromText.call(b, b._form.result);
    assert.deepEqual(d2, ["folha Lista da Ana", "salvar", "fechou", "abriu a folha", "Folha criada"]);
  });

  it("1.119.0: o texto repartido em várias folhas: fica o aviso disso, e não o Folha criada; o bloco apagado no meio: vai para o de sempre", () => {
    const ditos = [], a = app("review", ditos);
    a._queueSave = function () {
      this.folha = { ...this.folha, text: "Lista da Ana" };
      ditos.push("ficou em 2 folhas");
    };
    a._block = () => undefined;
    a._defaultTarget = () => "b2";
    a._openPage = (b) => ditos.push(`abriu ${b}`);
    comFolha("_createFromText(text, outro = false)")._createFromText.call(a, a._form.result);
    assert.deepEqual([ditos, a.folha.block], [["folha Lista da Ana", "ficou em 2 folhas", "fechou", "abriu b2"], "b2"]);
    // sem bloco nenhum, a janela fica com o texto
    a._defaultTarget = () => null;
    ditos.length = 0;
    comFolha("_createFromText(text, outro = false)")._createFromText.call(a, a._form.result);
    assert.deepEqual(ditos, []);
  });

  it("na janela de outro app, a folha gravada pelo outro avisa adicionado e a janela fica", () => {
    assert.match(appSrc, /async _janelaCriarFolha\(target, text, outro = false\) \{[\s\S]*?if \(outro\) return this\._outroFolha\(text\.trim\(\)\);\n\s+this\._haptic\("success"\);\n\s+this\._janelaSalvou/);
    assert.match(appSrc, /_outroFolha\(texto\) \{[\s\S]*?this\._abriuOutro\(firstLine\(linksToText\(texto\)\) \|\| "Folha"\);/);
  });

  it("os dois pés com o Adicionar e abrir outro, com contorno, antes do Adicionar", () => {
    const n = appSrc.match(/<button class="btn outline outro" \?disabled=\$\{!\(f\.result \|\| ""\)\.trim\(\)( \|\| f\.busy)?\} @click=\$\{\(\) => this\._createFromText\(f\.result, true\)\}>\$\{icon\("plus"\)\}Adicionar e abrir outro<\/button>\n\s+<button class="btn primary"/g) || [];
    assert.equal(n.length, 2);
  });
});
