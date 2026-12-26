// MemorIA 1.130.0 (a ideia ME-N01): os ingredientes de uma folha vão para a lista de compras do EconomIA. O nome tirado da linha
// (lib/ingredientes.js), o pedido ao EconomIA (lib/compras.js), a ferramenta do CorrerIA, a janela (frontend/src/compras.js) e o
// servidor de verdade com um EconomIA inventado.
import { after, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { click, text } from "./_lit.mjs";
import { tmpDir } from "./_helpers.mjs";
import { fechar, ligar } from "./_servidor.mjs";
import { casa } from "./fixtures/casa.mjs";
import { Store } from "../memoria/rootfs/app/lib/store.js";
import { Compras, NAO_ACEITA } from "../memoria/rootfs/app/lib/compras.js";
import { callTool, listTools, porNaLista, recursosDe, ToolError } from "../memoria/rootfs/app/lib/ferramentas.js";
import { comOQueTem, haDias, itensDaFolha, nomeDaCompra } from "../memoria/rootfs/app/lib/ingredientes.js";

const { html, nothing } = await import("../frontend/vendor/lit-all.min.js");
const { ComprasMixin } = await import("../frontend/src/compras.js");
const HOJE = new Date(2026, 10, 8, 10, 30);
const servidores = [];
after(async () => {
  for (const s of servidores) s.close();
  await fechar();
});

/** Um EconomIA inventado: a lista (nomes), os comprados ({nome: dia}) e o que recebeu. */
async function economia(share, { lista = ["Ovos"], comprados = {}, de = ["MemorIA"], status = 0, corpo = null } = {}) {
  const e = { lista: new Set(lista), pedidos: [], status, corpo };
  const srv = http.createServer((req, res) => {
    let b = "";
    req.on("data", (d) => (b += d));
    req.on("end", () => {
      const j = JSON.parse(b);
      e.pedidos.push({ app: req.headers["x-app"], chave: req.headers.authorization, url: req.url, ...j });
      const diz = (st, x) => (res.writeHead(st, { "content-type": "application/json" }), res.end(typeof x === "string" ? x : JSON.stringify(x)));
      if (e.status) return diz(e.status, e.corpo ?? { erro: "Mande nomes, de 1 a 100." });
      if (j.acao === "saber_varios") return diz(200, { itens: j.nomes.map((nome) => ({ nome, item: nome, na_lista: e.lista.has(nome), ultima: comprados[nome] || "" })) });
      if (j.acao === "tirar_varios") return diz(200, { tirados: j.nomes.filter((n) => e.lista.delete(n)) });
      const novos = j.nomes.filter((n) => !e.lista.has(n));
      for (const n of novos) e.lista.add(n);
      return diz(200, { postos: novos, novos, lista: "Semanal" });
    });
  });
  await new Promise((ok) => srv.listen(0, "127.0.0.1", ok));
  servidores.push(srv);
  e.url = `http://127.0.0.1:${srv.address().port}`;
  e.arquivo = (muda = {}) => {
    fs.mkdirSync(path.join(share, "economia"), { recursive: true });
    fs.writeFileSync(path.join(share, "economia", "integracao.json"), JSON.stringify({ app: "economia", chave: "chave-de-teste", url: e.url, compras: "/api/integracao/compras", compras_de: de, ...muda }));
  };
  e.arquivo();
  return e;
}

describe("o nome do que se compra", () => {
  for (const [linha, nome] of [
    ["2 xícaras (chá) de leite morno", "Leite"], ["3 ovos", "Ovos"], ["500g carne moída", "Carne moída"], ["100ml de leite de coco", "Leite de coco"], ["½ xícara de açúcar", "Açúcar"],
    ["1 e 1/2 xícara de farinha de trigo", "Farinha de trigo"], ["2 colheres (sopa) cheias de manteiga derretida", "Manteiga"], ["Sal e pimenta a gosto", "Sal e pimenta"], ["óleo para fritar", "Óleo"],
    ["1 dente de alho amassado", "Alho"], ["Pão de alho", "Pão de alho"], ["Cebola, picada", "Cebola"], ["1 pacote de macarrão (500 g)", "Macarrão"], ["2 a 3 tomates", "Tomates"], ["2x leite integral", "Leite integral"],
    ["1 gelatina", "Gelatina"], ["Uva", "Uva"], ["1 g", "1 g"], ["folhas de louro", "Louro"], ["queijo ralado", "Queijo ralado"], ["[Leite](https://exemplo.com.br)", "Leite"], ["", ""],
  ]) it(`${linha || "nada"} → ${nome || "nada"}`, () => assert.equal(nomeDaCompra(linha), nome));
});

describe("os itens da folha", () => {
  const nomes = (t) => itensDaFolha(t).map((i) => i.nome);
  it("com caixas, só elas: a marcada e a água vêm desmarcadas, e o nome repetido entra uma vez", () => {
    assert.deepEqual(itensDaFolha("Bolo\n☐ 3 ovos\n☑ Sal\n[ ] água\n[x] Fermento\nMisture 200 g de farinha\n☐ 2 ovos\n☐ "), [
      { linha: "3 ovos", nome: "Ovos", on: true }, { linha: "Sal", nome: "Sal", on: false }, { linha: "água", nome: "Água", on: false }, { linha: "Fermento", nome: "Fermento", on: false },
    ]);
  });
  it("sem caixas: embaixo de Ingredientes, até o preparo ou a linha em branco", () => {
    assert.deepEqual(nomes("Bolo de fubá\n\nINGREDIENTES (massa):\n\nPara a massa:\n3 ovos\n2 xícaras de açúcar\nModo de preparo\nmexa"), ["Ovos", "Açúcar"]);
    assert.deepEqual(nomes("Ingredientes\nfubá\n1. Misture tudo\n2. Asse"), ["Fubá"]);
    assert.deepEqual(nomes("Ingredientes\nfubá\nleite\n\nServe 8 pessoas"), ["Fubá", "Leite"]);
  });
  it("sem Ingredientes: as linhas com traço; sem elas, as que têm medida", () => {
    assert.deepEqual(itensDaFolha("Mercado\n- leite\n• pão"), [{ linha: "leite", nome: "Leite", on: true }, { linha: "pão", nome: "Pão", on: true }]);
    assert.deepEqual(nomes("Panqueca\n3 ovos\n200 g de farinha\n1. Misture tudo"), ["Ovos", "Farinha"]);
  });
  it("uma folha que não é de comprar não tem itens", () => {
    for (const t of ["", null, "Reunião das 10h\n\nPauta:\n1. Cronograma\n2. Orçamento", "10/11 reunião\n12 anos do Davi", "Ligar para a Carla"]) assert.deepEqual(itensDaFolha(t), []);
  });
  it("até 60 itens", () => assert.equal(itensDaFolha(Array.from({ length: 80 }, (_, i) => `☐ Item ${"abcdefghij"[i % 10]}${"abcdefgh"[Math.floor(i / 10)]}`).join("\n")).length, 60));
});

describe("o que o EconomIA já tem", () => {
  it("na lista ou comprado há até 7 dias: desmarcado, e diz por quê", () => {
    const itens = ["Leite", "Ovos", "Café", "Sal", "Arroz", "Uva"].map((nome) => ({ linha: nome, nome, on: true }));
    const sabe = [
      { nome: "Leite", item: "Leite integral 1 L", na_lista: true, ultima: "2026-11-07" }, { nome: "ovos", item: "Ovos", na_lista: false, ultima: "2026-11-08" }, { nome: "Café", item: "", na_lista: false, ultima: "2026-11-07" },
      { nome: "Sal", item: "Sal grosso", na_lista: false, ultima: "2026-11-01" }, { nome: "Arroz", item: "Arroz", na_lista: false, ultima: "2026-10-31" }, null,
    ];
    assert.deepEqual(comOQueTem(itens, sabe, HOJE).map((i) => [i.nome, i.on, i.diz]), [
      ["Leite", false, "já está na lista: Leite integral 1 L"], ["Ovos", false, "comprado hoje"], ["Café", false, "comprado ontem"], ["Sal", false, "comprado há 7 dias: Sal grosso"], ["Arroz", true, undefined], ["Uva", true, undefined],
    ]);
    assert.deepEqual(comOQueTem(itens, null, HOJE), itens);
  });
  it("os dias, só de um dia que já foi", () => assert.deepEqual([haDias("2026-11-08", HOJE), haDias("2026-10-31", HOJE), haDias("2026-11-09", HOJE), haDias("", HOJE), haDias(undefined)], [0, 8, null, null, null]));
});

describe("o pedido ao EconomIA", () => {
  it("sem o arquivo, ou sem o MemorIA nele: não há para quem pedir", async () => {
    const share = tmpDir("memoria-share-");
    const c = new Compras({ shareDir: share });
    assert.equal(c.info(), null);
    await assert.rejects(c.saber(["Leite"]), { code: "economia_off", message: NAO_ACEITA });
    const e = await economia(share, { de: ["InventarIA"] });
    assert.equal(c.info(), null, "o EconomIA não ligou as Receitas do MemorIA");
    e.arquivo({ compras_de: ["MemorIA"], compras: "https://exemplo.com.br/x" });
    assert.equal(c.info(), null, "só um caminho dele");
  });
  it("vai com a chave e o nome do app, só com os nomes; um endereço que não responde passa para o outro", async () => {
    const share = tmpDir("memoria-share-");
    const e = await economia(share, { comprados: { Café: "2026-11-07" } });
    e.arquivo({ url: "http://127.0.0.1:9", ip_url: `${e.url}/` });
    const c = new Compras({ shareDir: share });
    assert.deepEqual(await c.saber([" Leite ", "Café", "Ovos", "Leite", "", "x", null]), {
      itens: [{ nome: "Leite", item: "Leite", na_lista: false, ultima: "" }, { nome: "Café", item: "Café", na_lista: false, ultima: "2026-11-07" }, { nome: "Ovos", item: "Ovos", na_lista: true, ultima: "" }],
    });
    assert.deepEqual(e.pedidos, [{ app: "MemorIA", chave: "Bearer chave-de-teste", url: "/api/integracao/compras", acao: "saber_varios", nomes: ["Leite", "Café", "Ovos"] }]);
    assert.deepEqual(await c.por(["Leite", "Ovos"]), { postos: ["Leite"], novos: ["Leite"], lista: "Semanal" });
    assert.deepEqual(await c.tirar(["Leite"]), { tirados: ["Leite"] });
    assert.deepEqual(await c.saber([]), { itens: [] });
    assert.equal(e.pedidos.length, 3, "sem nomes, nem pergunta");
  });
  it("a recusa, o erro dele e o silêncio, cada um com a sua frase", async () => {
    const share = tmpDir("memoria-share-");
    const e = await economia(share, { status: 401 });
    const c = new Compras({ shareDir: share, prazo: 500 });
    await assert.rejects(c.por(["Leite"]), { code: "economia_off", message: NAO_ACEITA });
    e.status = 400;
    await assert.rejects(c.por(["Leite"]), { code: "economia_error", message: "Mande nomes, de 1 a 100." });
    for (const [st, corpo] of [[404, "<html>"], [200, "não é JSON"], [500, { erro: "x" }]]) {
      Object.assign(e, { status: st, corpo });
      await assert.rejects(c.por(["Leite"]), { message: "O EconomIA não aceitou o pedido. Atualize o EconomIA." });
    }
    Object.assign(e, { status: 200, corpo: { itens: "x", postos: [1, "Leite"], lista: 3 } });
    assert.deepEqual(await c.saber(["Leite"]), { itens: [] });
    assert.deepEqual(await c.por(["Leite"]), { postos: ["Leite"], novos: [], lista: "" });
    e.arquivo({ url: "http://127.0.0.1:9" });
    await assert.rejects(c.por(["Leite"]), { code: "economia_error", message: /^O EconomIA não respondeu\./ });
  });
});

describe("pelo CorrerIA: por_na_lista", () => {
  const nova = (texto) => {
    const dir = tmpDir("memoria-compras-");
    fs.writeFileSync(path.join(dir, "memoria.json"), JSON.stringify(casa(HOJE.getTime())));
    const store = new Store(dir, { info() {}, warn() {}, error() {} });
    const p = store.savePage({ block: "mercado0001", text: texto });
    return [store, p.id];
  };
  const compras = (sabe = [], r = { postos: ["Leite"], novos: ["Leite"], lista: "" }) => {
    const c = { pedidos: [], saber: async () => ({ itens: sabe }), por: async (n) => (c.pedidos.push(n), { ...r, postos: r.postos || n }) };
    return c;
  };
  const ruim = (p, re) => assert.rejects(p, (err) => err instanceof ToolError && re.test(err.message));

  it("só aparece com o EconomIA aceitando; chamada assim mesmo, diz onde ligar", async () => {
    const tem = (on) => listTools(recursosDe({}, on)).ferramentas.some((f) => f.nome === "por_na_lista");
    assert.deepEqual([tem({}), tem({ compras: true })], [false, true]);
    const [store, id] = nova("☐ Leite");
    await ruim(porNaLista(store, { folha: id }, null), /Receitas do MemorIA/);
    assert.throws(() => callTool("por_na_lista", { folha: id }, { store }), /Receitas do MemorIA/);
  });
  it("sem itens, vão os que faltam, e a resposta diz o que ficou de fora", async () => {
    const [store, id] = nova("☐ 1 litro de leite\n☐ Ovos\n☑ Sal");
    let c = compras([{ nome: "Ovos", item: "Ovos", na_lista: true }], { lista: "Semanal", novos: [] });
    assert.equal(await porNaLista(store, { folha: id }, c), "Na lista de compras Semanal do EconomIA: Leite. Ficaram de fora: Ovos (já está na lista).");
    assert.deepEqual(c.pedidos, [["Leite"]]);
    c = compras([{ nome: "Ovos", item: "Ovos", na_lista: true }, { nome: "Leite", item: "Leite", na_lista: true }]);
    assert.match(await porNaLista(store, { folha: id }, c), /^Nada a pôr na lista de compras\. Ficaram de fora: Leite/);
    assert.deepEqual(c.pedidos, []);
  });
  it("com itens, só os ditos", async () => {
    const [store, id] = nova("Bolo da vó");
    const c = compras([], { postos: [], novos: [] });
    assert.equal(await porNaLista(store, { folha: id, itens: ["Fubá", " "] }, c), "Já estavam na lista de compras: Fubá.");
    assert.deepEqual(c.pedidos, [["Fubá"]]);
    assert.equal(await porNaLista(store, { folha: id, itens: "Leite" }, compras()), "Na lista de compras do EconomIA: Leite.");
    await ruim(porNaLista(store, { folha: id }, c), /Não achei ingredientes nesta folha/);
    await ruim(porNaLista(store, { folha: id, quais: 1 }, c), /quais/);
    await ruim(porNaLista(store, null, c), /folha/i);
  });
  it("o EconomIA que falha vira uma resposta; um erro do programa, não", async () => {
    const [store, id] = nova("☐ Leite");
    const falha = (err) => ({ ...compras(), saber: async () => Promise.reject(err) });
    await ruim(porNaLista(store, { folha: id }, falha(Object.assign(new Error("O EconomIA não respondeu."), { code: "economia_error" }))), /não respondeu/);
    await assert.rejects(porNaLista(store, { folha: id }, falha(new TypeError("x"))), TypeError);
  });
});

describe("a janela", () => {
  const abrir = (o = {}) => {
    const t = Object.assign(new (ComprasMixin(class {}))(), {
      _compras: true, avisos: [], _page: (id) => (id === "f1" ? { id, text: "☐ 2 litros de leite\n☐ Ovos" } : null),
      _openSubSheet(s, f) { t._sheet = s; t._form = f; }, _closeSheet() { t._sheet = null; }, _sheetBack() { t._sheet = null; }, _setForm(f) { t._form = { ...t._form, ...f }; },
      _showToast(texto, acao) { t.avisos.push(acao ? `${texto} [${acao.label}]` : texto); t.acao = acao; }, _haptic() {}, _sheetHead: (nome) => html`<h3>${nome}</h3>`, _porqueNaoVeio: () => "Sem conexão. Tente de novo.",
      api: { comprasSaber: async (n) => ({ itens: n.map((nome) => ({ nome, item: nome, na_lista: nome === "Ovos" })) }), comprasPor: async (n) => ({ postos: n, novos: n, lista: "" }), comprasTirar: async (n) => ((t.tirou = n), {}) },
      ...o,
    });
    return t;
  };
  it("a linha do ⋯ só com o EconomIA aceitando e itens na folha", () => {
    const t = abrir();
    assert.deepEqual([t._temCompras({ text: "☐ Leite" }), t._temCompras({ text: "Oi" })], [true, false]);
    t._compras = false;
    assert.equal(t._temCompras({ text: "☐ Leite" }), false);
  });
  it("carrega, marca, põe e desfaz", async () => {
    const t = abrir();
    const lendo = t._openCompras("f1");
    assert.match(text(t._renderCompras()), /Carregando…/);
    t._porNaLista(); // ainda lendo: nada
    await lendo;
    assert.match(text(t._renderCompras()), /2 litros de leite .*Já está na lista.* Pôr 1 item$/);
    t._compraMuda(1, { on: true });
    assert.match(text(t._renderCompras()), /Pôr 2 itens$/);
    await t._porNaLista();
    assert.deepEqual([t._sheet, t.avisos], [null, ["2 itens postos na lista de compras [Desfazer]"]]);
    await t.acao.run();
    assert.deepEqual([t.tirou, t.avisos.at(-1)], [["Leite", "Ovos"], "Itens fora da lista de compras"]);
    await t._tiraDaLista(["Leite"]);
    assert.equal(t.avisos.at(-1), "Item fora da lista de compras");
    t.api.comprasTirar = async () => Promise.reject(new Error("x"));
    await t._tiraDaLista(["Leite"]);
    assert.equal(t.avisos.at(-1), "Sem conexão. Tente de novo.");
    t._openCompras("outra");
    assert.equal(t._sheet, null, "a folha que saiu fecha a janela");
  });
  it("os avisos: nada marcado, já estavam, a lista pelo nome", async () => {
    const t = abrir();
    await t._openCompras("f1");
    t._compraMuda(0, { on: false });
    assert.match(text(t._renderCompras()), /Pôr na lista$/);
    await t._porNaLista();
    assert.deepEqual(t.avisos, ["Marque pelo menos um item."]);
    t._compraMuda(0, { on: true });
    t.api.comprasPor = async () => ({ postos: [], novos: [], lista: "Semanal" });
    await t._porNaLista();
    assert.equal(t.avisos.at(-1), "O item já estava na lista Semanal");
    await t._openCompras("f1");
    t._compraMuda(1, { on: true });
    await t._porNaLista();
    assert.equal(t.avisos.at(-1), "Os itens já estavam na lista Semanal");
    await t._openCompras("f1");
    t.api.comprasPor = async () => ({ postos: ["Leite"], novos: [], lista: "" });
    await t._porNaLista();
    assert.equal(t.avisos.at(-1), "1 item posto na lista de compras");
  });
  it("o EconomIA que não responde: o motivo e o Tentar de novo; ao pôr, a janela fica", async () => {
    const t = abrir();
    const { comprasSaber } = t.api;
    const cala = async () => Promise.reject(Object.assign(new Error("O EconomIA não respondeu."), { code: "economia_error" }));
    t.api.comprasSaber = cala;
    await t._openCompras("f1");
    assert.match(text(t._renderCompras()), /O EconomIA não respondeu\. Tentar de novo$/);
    t.api.comprasSaber = comprasSaber;
    click(t._renderCompras(), "Tentar de novo");
    await new Promise((r) => setTimeout(r, 5));
    assert.equal(t._form.itens.length, 2);
    t.api.comprasPor = cala;
    await t._porNaLista();
    assert.deepEqual([t._sheet, t._form.busy, t.avisos.at(-1)], ["compras", false, "O EconomIA não respondeu."]);
    // a janela fechada antes da resposta: nada volta a abrir
    for (const api of [comprasSaber, cala]) {
      t.api.comprasSaber = api;
      const p = t._openCompras("f1");
      t._closeSheet();
      const antes = t._form;
      await p;
      assert.equal(t._form, antes);
    }
  });
});

describe("no servidor de verdade", () => {
  it("o EconomIA liga e desliga; a tela pergunta, põe e desfaz; o CorrerIA usa a ferramenta", async () => {
    const dir = tmpDir("memoria-serv-");
    const share = path.join(dir, "share");
    const c = await ligar(casa(Date.now()), { dir, env: { MEMORIA_NB_OLHAR_MS: "60" } });
    const ana = await c.tela("u-ana");
    assert.equal((await ana("bootstrap")).compras, false);
    await assert.rejects(ana("compras/saber", { nomes: ["Leite"] }), { code: "economia_off" });
    const e = await economia(share);
    const ate = async (tem) => {
      for (const fim = Date.now() + 5000; Date.now() < fim; await new Promise((r) => setTimeout(r, 20))) if (tem()) return true;
      return false;
    };
    const chegou = (on) => ate(() => (ana.avisos.filter((x) => x.kind === "compras").at(-1) || {}).on === on);
    assert.ok(await chegou(true), "as telas ouvem");
    assert.equal((await ana("bootstrap")).compras, true);
    assert.deepEqual((await ana("compras/saber", { nomes: ["Ovos", "Leite"] })).itens.map((i) => i.na_lista), [true, false]);
    assert.deepEqual((await ana("compras/por", { nomes: ["Leite"] })).novos, ["Leite"]);
    assert.deepEqual((await ana("compras/tirar", { nomes: ["Leite"] })).tirados, ["Leite"]);
    await ana("settings/save", { app: { correria: true } });
    const info = JSON.parse(fs.readFileSync(path.join(share, "memoria", "correria.json"), "utf8"));
    assert.equal(info.recursos.compras, true);
    const folha = await ana("page/save", { page: { block: "mercado0001", text: "Bolo\n☐ 3 ovos\n☐ 1 kg de fubá" } });
    const res = await fetch(`${c.url}/api/integracao/ferramentas`, {
      method: "POST", headers: { authorization: `Bearer ${info.chave}`, "x-app": "CorrerIA", "content-type": "application/json" },
      body: JSON.stringify({ nome: "por_na_lista", argumentos: { folha: folha.id }, pessoa: { id: "person.ana", nome: "Ana" }, cliente: "CorrerIA" }),
    });
    assert.deepEqual([res.status, (await res.json()).texto], [200, "Na lista de compras Semanal do EconomIA: Fubá. Ficaram de fora: Ovos (já está na lista)."]);
    e.arquivo({ compras_de: ["InventarIA"] });
    assert.ok(await chegou(false), "desligado lá, a opção some das telas");
    assert.ok(await ate(() => JSON.parse(fs.readFileSync(path.join(share, "memoria", "correria.json"), "utf8")).recursos.compras === false), "e o CorrerIA sabe");
  });
});
