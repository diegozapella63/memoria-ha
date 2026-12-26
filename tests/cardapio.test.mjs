// MemorIA 1.131.0 (a ideia ME-N04): o Cardápio da semana. As contas (lib/cardapio.js), o que o store guarda, as ferramentas do CorrerIA,
// a janela e a linha do Agora (frontend/src/cardapio.js) e o servidor de verdade.
import { after, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { click, render, text } from "./_lit.mjs";
import { tmpDir } from "./_helpers.mjs";
import { fechar, ligar } from "./_servidor.mjs";
import { casa } from "./fixtures/casa.mjs";
import { Store } from "../memoria/rootfs/app/lib/store.js";
import { callTool, listTools, porNaLista, recursosDe, ToolError } from "../memoria/rootfs/app/lib/ferramentas.js";
import { comCardapio, deHoje, diaOk, itensDaSemana, menuIn, mudaMenu, nomeDaFolha, noDia, semana, ymdDe } from "../memoria/rootfs/app/lib/cardapio.js";

const { html } = await import("../frontend/vendor/lit-all.min.js");
const { CardapioMixin } = await import("../frontend/src/cardapio.js");
const HOJE = new Date(2026, 11, 26, 18, 30); // um sábado
after(() => fechar());

const LASANHA = "Lasanha\nIngredientes\n3 ovos\n500 g de carne moída\nModo de preparo\nAsse por 40 minutos";
const BOLO = "Bolo de fubá\n☐ 2 ovos\n☐ 1 xícara de fubá\n☑ Leite";
const dados = (menu, o = {}) => ({
  blocks: [{ id: "receitas01", name: "Receitas", cardapio: true, menu, ...o }],
  pages: [{ id: "lasanha001", block: "receitas01", text: LASANHA }, { id: "bolofuba01", block: "receitas01", text: BOLO }, { id: "embranco01", block: "receitas01", text: " \n" }],
});

describe("as contas", () => {
  it("os 7 dias, de hoje em diante, com o nome de cada um, também na virada do ano", () => {
    assert.deepEqual(semana(HOJE).map((d) => d.nome), ["Hoje", "Amanhã", "Segunda, 28/12", "Terça, 29/12", "Quarta, 30/12", "Quinta, 31/12", "Sexta, 01/01"]);
    assert.deepEqual([semana(HOJE)[0].dia, semana(HOJE)[6].dia, ymdDe(HOJE)], ["2026-12-26", "2027-01-01", "2026-12-26"]);
    assert.deepEqual(["2026-12-26", "2026-02-30", "26/12/2026", "", null].map(diaOk), [true, false, false, false, false]);
  });
  it("um dia por vez: põe, troca, tira, e os de mais de 14 dias saem", () => {
    let m = mudaMenu(undefined, "2026-12-26", { page: "lasanha001" }, HOJE);
    m = mudaMenu({ ...m, "2026-12-12": { txt: "Pizza" }, "2026-12-11": { txt: "Sopa" } }, "2026-12-27", { txt: "  Sobras   de ontem " }, HOJE);
    assert.deepEqual(m, { "2026-12-26": { page: "lasanha001" }, "2026-12-12": { txt: "Pizza" }, "2026-12-27": { txt: "Sobras de ontem" } });
    assert.deepEqual(mudaMenu({ "2026-12-26": { txt: "Pizza" } }, "2026-12-26", { page: "bolofuba01" }, HOJE), { "2026-12-26": { page: "bolofuba01" } });
    assert.equal(mudaMenu({ "2026-12-26": { txt: "Pizza" } }, "2026-12-26", null, HOJE), undefined);
    assert.equal(mudaMenu({}, "2026-12-26", { page: "x", txt: 3 }, HOJE), undefined);
    assert.equal(mudaMenu({}, "2026-12-26", { txt: "a".repeat(80) }, HOJE)["2026-12-26"].txt.length, 60);
  });
  it("de um arquivo, só o que vale", () => {
    assert.deepEqual(menuIn({ "2026-12-26": { page: "lasanha001", lixo: 1 }, "2026-13-01": { txt: "Pizza" }, "2026-12-27": "Pizza", "2026-12-28": { txt: "Sopa" } }), { "2026-12-26": { page: "lasanha001" }, "2026-12-28": { txt: "Sopa" } });
    for (const v of [undefined, null, [], "x", {}, { "2026-12-26": null }]) assert.equal(menuIn(v), undefined);
  });
  it("o de hoje: a folha, o texto, a folha apagada e a em branco; com mais de um bloco, o nome de cada um", () => {
    const d = dados({ "2026-12-26": { page: "lasanha001" }, "2026-12-27": { txt: "Pizza" }, "2026-12-28": { page: "apagada001" }, "2026-12-29": { page: "embranco01" } });
    const b = d.blocks[0];
    assert.deepEqual(["2026-12-26", "2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30"].map((x) => noDia(d, b, x)), [{ nome: "Lasanha", page: "lasanha001" }, { nome: "Pizza" }, null, null, null]);
    assert.equal(noDia(d, null, "2026-12-26"), null);
    assert.deepEqual(["☐ Pão", "[x] Sopa", "[Torta](https://exemplo.com/t)", ""].map((t) => nomeDaFolha({ text: t })), ["Pão", "Sopa", "Torta", ""]);
    assert.equal(nomeDaFolha(null), "");
    d.blocks.push({ id: "lanches001", name: "Lanches", cardapio: true, menu: { "2026-12-26": { txt: "Pão de queijo" } } }, { id: "velho00001", name: "Velho", cardapio: true, archived: 1, menu: b.menu }, { id: "outro00001", name: "Outro", menu: b.menu });
    assert.deepEqual(comCardapio(d).map((x) => x.name), ["Receitas", "Lanches"]);
    assert.deepEqual(deHoje(d, comCardapio(d), "2026-12-26").map((x) => [x.rotulo, x.nome]), [["Receitas", "Lasanha"], ["Lanches", "Pão de queijo"]]);
    assert.deepEqual(deHoje(d, comCardapio(d), "2026-12-27").map((x) => [x.rotulo, x.nome]), [["Hoje", "Pizza"]]);
  });
  it("o que comprar: as receitas somadas, um de cada nome, dizendo de qual receita; a repetida conta uma vez", () => {
    const d = dados({ "2026-12-26": { page: "lasanha001" }, "2026-12-27": { page: "bolofuba01" }, "2026-12-28": { page: "lasanha001" }, "2026-12-29": { txt: "Pizza" } });
    assert.deepEqual(itensDaSemana(d, d.blocks[0], HOJE), [
      { linha: "3 ovos (Lasanha) · 2 ovos (Bolo de fubá)", nome: "Ovos", on: true }, { linha: "500 g de carne moída (Lasanha)", nome: "Carne moída", on: true },
      { linha: "1 xícara de fubá (Bolo de fubá)", nome: "Fubá", on: true }, { linha: "Leite (Bolo de fubá)", nome: "Leite", on: false },
    ]);
    d.blocks[0].menu = { "2026-12-26": { page: "lasanha001" }, "2026-12-20": { page: "bolofuba01" } }; // o dia que já foi não entra
    assert.deepEqual(itensDaSemana(d, d.blocks[0], HOJE).map((i) => i.linha), ["3 ovos", "500 g de carne moída"]);
    d.blocks[0].menu = { "2026-12-27": { txt: "Pizza" } };
    assert.deepEqual(itensDaSemana(d, d.blocks[0], HOJE), []);
  });
});

/** A casa de teste com um bloco de receitas. */
function loja() {
  const dir = tmpDir("memoria-cardapio-");
  fs.writeFileSync(path.join(dir, "memoria.json"), JSON.stringify(casa(HOJE.getTime())));
  const abre = () => new Store(dir, { info() {}, warn() {}, error() {} });
  const store = abre();
  const b = store.saveBlock({ name: "Receitas", cardapio: true });
  const l = store.savePage({ block: b.id, text: LASANHA });
  const f = store.savePage({ block: b.id, text: BOLO });
  return { store, abre, b, l, f };
}

describe("o que fica guardado", () => {
  it("a opção e o cardápio voltam ao abrir; desligada, o escolhido fica para quando ligar de novo", () => {
    const { store, abre, b, l } = loja();
    store.saveCardapio(b.id, "2026-12-26", { page: l.id }, HOJE);
    store.saveCardapio(b.id, "2026-12-27", { txt: "Pizza" }, HOJE);
    store.saveBlock({ id: b.id, name: "Receitas da casa" }); // o que não veio não muda
    store.flush();
    let r = abre().block(b.id);
    assert.deepEqual([r.cardapio, r.menu], [true, { "2026-12-26": { page: l.id }, "2026-12-27": { txt: "Pizza" } }]);
    store.saveBlock({ id: b.id, cardapio: false });
    store.flush();
    r = abre().block(b.id);
    assert.deepEqual(["cardapio" in r, Object.keys(r.menu).length], [false, 2]);
    store.saveCardapio(b.id, "2026-12-26", null, HOJE);
    assert.equal("menu" in store.saveCardapio(b.id, "2026-12-27", null, HOJE), false);
  });
  it("o dia que não existe, o bloco e a folha apagados dizem o que houve; a folha que volta volta ao dia", () => {
    const { store, b, l } = loja();
    assert.throws(() => store.saveCardapio("naoexiste1", "2026-12-26", { txt: "Pizza" }), /bloco foi apagado/);
    assert.throws(() => store.saveCardapio(b.id, "2026-02-30", { txt: "Pizza" }), /dia inválido/);
    assert.throws(() => store.saveCardapio(b.id, "2026-12-26", { page: "naoexiste1" }), /folha foi apagada/);
    store.saveCardapio(b.id, "2026-12-26", { page: l.id }, HOJE);
    const pagina = store.page(l.id);
    store.deletePage(l.id);
    assert.equal(noDia(store.data, store.block(b.id), "2026-12-26"), null);
    store.data.pages.push(pagina);
    assert.equal(noDia(store.data, store.block(b.id), "2026-12-26").nome, "Lasanha");
  });
});

describe("pelo CorrerIA", () => {
  const usa = (store, nome, args = {}) => callTool(nome, args, { store, now: HOJE });
  const ruim = (f, re) => assert.throws(f, (err) => err instanceof ToolError && re.test(err.message));
  it("só com um bloco com o cardápio; ligar e desligar pelo editar_bloco", () => {
    const { store, b } = loja();
    const nomes = (on) => listTools(recursosDe({}, on)).ferramentas.map((f) => f.nome).filter((n) => /cardapio/.test(n));
    assert.deepEqual([nomes({}), nomes({ cardapio: true })], [[], ["cardapio", "mudar_cardapio"]]);
    ruim(() => usa(store, "editar_bloco", { bloco: "Receitas", cardapio: "sim" }), /cardapio: true/);
    usa(store, "editar_bloco", { bloco: "Receitas", cardapio: false });
    assert.equal("cardapio" in store.block(b.id), false);
    ruim(() => usa(store, "cardapio"), /Nenhum bloco com o Cardápio/);
    usa(store, "editar_bloco", { bloco: "Receitas", cardapio: true });
    assert.equal(store.block(b.id).cardapio, true);
  });
  it("lê e muda: a folha pelo nome ou pelo id, o texto e o tirar", () => {
    const { store, b, l } = loja();
    const r = usa(store, "mudar_cardapio", { dia: "hoje", folha: "lasanha" });
    assert.deepEqual([r.texto, r.events[0].kind], ["26/12/2026: Lasanha.", "block"]);
    assert.equal(usa(store, "mudar_cardapio", { dia: "2026-12-28", folha: l.id }).texto, "28/12/2026: Lasanha.");
    assert.equal(usa(store, "mudar_cardapio", { dia: "amanhã", texto: "Pizza", bloco: "Receitas" }).texto, "27/12/2026: Pizza.");
    const lido = JSON.parse(usa(store, "cardapio").texto);
    assert.deepEqual(lido.blocos.map((x) => x.bloco), ["Receitas"]);
    assert.deepEqual(lido.blocos[0].dias.slice(0, 4).map((d) => [d.nome, d.escolha, d.folha]), [["Hoje", "Lasanha", l.id], ["Amanhã", "Pizza", undefined], ["Segunda, 28/12", "Lasanha", l.id], ["Terça, 29/12", "", undefined]]);
    assert.equal(usa(store, "mudar_cardapio", { dia: "hoje", tirar: true }).texto, "26/12/2026: nada escolhido.");
    assert.equal(noDia(store.data, store.block(b.id), "2026-12-26"), null);
  });
  it("o que falta ou não existe, dito por extenso", () => {
    const { store } = loja();
    ruim(() => usa(store, "mudar_cardapio", { dia: "hoje" }), /Diga a folha ou o texto/);
    ruim(() => usa(store, "mudar_cardapio", { dia: "sexta", texto: "Pizza" }), /^dia: data inválida/);
    ruim(() => usa(store, "mudar_cardapio", { dia: "hoje", folha: "Feijoada" }), /Folha não encontrada: Feijoada\. As folhas do bloco Receitas: Lasanha/);
    ruim(() => usa(store, "mudar_cardapio", { dia: "hoje", texto: "Pizza", bloco: "Mercado" }), /está sem o Cardápio da semana/);
    store.saveBlock({ name: "Lanches", cardapio: true });
    ruim(() => usa(store, "mudar_cardapio", { dia: "hoje", texto: "Pizza" }), /Diga o bloco do cardápio: Receitas .*, Lanches/);
    assert.equal(JSON.parse(usa(store, "cardapio").texto).blocos.length, 2);
    assert.equal(JSON.parse(usa(store, "cardapio", { bloco: "Lanches" }).texto).blocos.length, 1);
    const vazio = store.saveBlock({ name: "Doces", cardapio: true });
    ruim(() => usa(store, "mudar_cardapio", { dia: "hoje", folha: "Pudim", bloco: vazio.id }), /nenhuma escrita/);
  });
  it("por_na_lista com semana: true: os ingredientes de todas as receitas dos próximos dias", async () => {
    const { store, b, l, f } = loja();
    const c = { pedidos: [], saber: async () => ({ itens: [{ nome: "Ovos", item: "Ovos", na_lista: true }] }), por: async (n) => (c.pedidos.push(n), { postos: n, novos: n, lista: "" }) };
    await assert.rejects(porNaLista(store, { semana: true }, c), /não tem receita com ingredientes/);
    const hoje = new Date();
    store.saveCardapio(b.id, semana(hoje)[0].dia, { page: l.id }, hoje);
    store.saveCardapio(b.id, semana(hoje)[2].dia, { page: f.id }, hoje);
    assert.equal(await porNaLista(store, { semana: true }, c), "Na lista de compras do EconomIA: Carne moída, Fubá. Ficaram de fora: Ovos (já está na lista).");
  });
});

describe("a tela", () => {
  const abrir = (o = {}) => {
    const d = dados({ "2026-12-26": { page: "lasanha001" }, "2026-12-27": { txt: "Pizza" } });
    const t = Object.assign(new (CardapioMixin(class {}))(), {
      _data: d, _now: HOJE.getTime(), _compras: true, avisos: [], abertas: [], cheia: false,
      _block: (id) => d.blocks.find((b) => b.id === id), _pagesOf: () => d.pages, _mine: () => true, _fullOn: () => t.cheia, _haptic() {},
      _openSheet(s, f) { t._sheet = s; t._form = f; }, _openSubSheet(s, f) { t.pai = [t._sheet, t._form]; t._sheet = s; t._form = f; }, _sheetBack() { [t._sheet, t._form] = t.pai; }, _setForm(f) { t._form = { ...t._form, ...f }; },
      _showToast(x, acao) { t.avisos.push(acao ? `${x} [${acao.label}]` : x); t.acao = acao; }, _sheetHead: (nome) => html`<h3>${nome}</h3>`, _porqueNaoVeio: () => "Sem conexão. Tente de novo.",
      _openPage: (b, p) => t.abertas.push([b, p]), _openComprasDaSemana: (b) => t.abertas.push(["compras", b.id]),
      _onEvent: (ev) => (d.blocks[0] = ev.block), api: { cardapioDia: async (id, dia, x) => ({ ...d.blocks[0], menu: mudaMenu(d.blocks[0].menu, dia, x, HOJE) }) }, ...o,
    });
    return t;
  };
  it("o Agora diz o de hoje, e o toque abre a receita; no bloco, o botão abre a semana", () => {
    const t = abrir();
    assert.match(text(t._renderHojeNoAgora()), /Hoje: Lasanha/);
    click(t._renderHojeNoAgora(), "Hoje: Lasanha");
    assert.deepEqual(t.abertas, [["receitas01", "lasanha001"]]);
    click(t._renderCardapioDoBloco(t._data.blocks[0]), "Hoje: Lasanha");
    assert.deepEqual([t._sheet, t._form.bloco], ["cardapio", "receitas01"]);
    t._mine = () => false;
    assert.equal(text(t._renderHojeNoAgora()), "");
    const b = t._data.blocks[0];
    b.menu = { "2026-12-26": { txt: "Pizza" } };
    t._mine = () => true;
    t._sheet = null;
    click(t._renderHojeNoAgora(), "Hoje: Pizza"); // sem receita para abrir: a semana
    assert.equal(t._sheet, "cardapio");
    b.menu = undefined;
    assert.match(text(t._renderCardapioDoBloco(b)), /^Cardápio da semana$/);
    assert.equal(text(t._renderCardapioDoBloco({ ...b, archived: 1 })) + text(t._renderCardapioDoBloco({ ...b, cardapio: undefined })), "");
  });
  it("na Tela cheia, só o de hoje: a receita abre, o texto não abre janela nenhuma", () => {
    const t = abrir();
    t.cheia = true;
    click(t._renderCardapioDoBloco(t._data.blocks[0]), "Hoje: Lasanha");
    assert.deepEqual(t.abertas, [["receitas01", "lasanha001"]]);
    t._data.blocks[0].menu = { "2026-12-26": { txt: "Pizza" } };
    click(t._renderCardapioDoBloco(t._data.blocks[0]), "Hoje: Pizza");
    assert.equal(t._sheet, undefined);
    t._data.blocks[0].menu = undefined;
    assert.equal(text(t._renderCardapioDoBloco(t._data.blocks[0])), "");
  });
  it("a semana: os 7 dias; o Pôr tudo na lista só com o EconomIA e com o que comprar", () => {
    const t = abrir();
    t._openCardapio("receitas01");
    const s = text(t._renderCardapio());
    assert.match(s, /Hoje\s*Lasanha\s*Amanhã\s*Pizza\s*Segunda, 28\/12\s*Nada escolhido/);
    click(t._renderCardapio(), "Pôr tudo na lista");
    assert.deepEqual(t.abertas, [["compras", "receitas01"]]);
    t._compras = false;
    assert.doesNotMatch(text(t._renderCardapio()), /Pôr tudo/);
    t._compras = true;
    t._data.blocks[0].menu = { "2026-12-27": { txt: "Pizza" } };
    assert.doesNotMatch(text(t._renderCardapio()), /Pôr tudo/);
    t._form = { bloco: "apagado001" };
    assert.equal(text(t._renderCardapio()).trim(), "Cardápio da semana");
  });
  it("o dia: a folha põe, a escolhida tira com o Desfazer, e o Outro aceita um texto", async () => {
    const t = abrir();
    const menu = () => t._data.blocks[0].menu;
    const passou = () => new Promise((r) => setTimeout(r, 0));
    t._openCardapio("receitas01");
    click(t._renderCardapio(), "Segunda, 28/12 Nada escolhido");
    assert.equal(t._sheet, "cardapiodia");
    assert.match(text(t._renderCardapioDia()), /Segunda, 28\/12\s*Bolo de fubá\s*Lasanha\s*Outro/); // em ordem, sem a folha em branco
    click(t._renderCardapioDia(), "Bolo de fubá");
    await passou();
    assert.deepEqual([t._sheet, menu()["2026-12-28"], t.avisos], ["cardapio", { page: "bolofuba01" }, []]);
    click(t._renderCardapio(), "Hoje Lasanha");
    assert.match(render(t._renderCardapioDia()).html, /class="pick on" aria-pressed=(")?true/);
    click(t._renderCardapioDia(), "Lasanha");
    await passou();
    assert.deepEqual([menu()["2026-12-26"], t.avisos.at(-1)], [undefined, "Hoje: nada escolhido [Desfazer]"]);
    await t.acao.run();
    assert.deepEqual(menu()["2026-12-26"], { page: "lasanha001" });
    // o Outro: vazio pede o texto; com texto, põe; apagado, tira; numa folha escolhida, o Salvar só fecha
    click(t._renderCardapio(), "Terça, 29/12 Nada escolhido");
    click(t._renderCardapioDia(), "Salvar");
    assert.equal(t.avisos.at(-1), "Escreva o que vai nesse dia.");
    t._setForm({ txt: " Sobras " });
    click(t._renderCardapioDia(), "Salvar");
    await passou();
    assert.deepEqual(menu()["2026-12-29"], { txt: "Sobras" });
    click(t._renderCardapio(), "Terça, 29/12 Sobras");
    assert.equal(t._form.txt, "Sobras");
    t._setForm({ txt: "" });
    click(t._renderCardapioDia(), "Salvar");
    await passou();
    assert.equal(menu()["2026-12-29"], undefined);
    click(t._renderCardapio(), "Hoje Lasanha");
    click(t._renderCardapioDia(), "Salvar");
    assert.deepEqual([t._sheet, menu()["2026-12-26"]], ["cardapio", { page: "lasanha001" }]);
    click(t._renderCardapio(), "Hoje Lasanha");
    click(t._renderCardapioDia(), "Cancelar");
    assert.equal(t._sheet, "cardapio");
  });
  it("sem folhas, muitas folhas com o Procurar, e a falha que fica na janela", async () => {
    const t = abrir();
    t._openCardapioDia("receitas01", "2026-12-28", "Segunda, 28/12");
    t._pagesOf = () => [];
    assert.match(text(t._renderCardapioDia()), /Nenhuma folha escrita neste bloco\./);
    t._pagesOf = () => Array.from({ length: 13 }, (_, i) => ({ id: `folha0000${i}`, text: i ? `Receita ${i}` : "Pão de ló" }));
    assert.match(render(t._renderCardapioDia()).html, /type="search"/);
    t._setForm({ q: "pao" });
    assert.match(text(t._renderCardapioDia()), /Segunda, 28\/12\s*Pão de ló\s*Outro/);
    t._setForm({ q: "peixe" });
    assert.match(text(t._renderCardapioDia()), /Nenhuma folha com «peixe»\./);
    t._setForm({ q: "" });
    t.api.cardapioDia = async () => Promise.reject(new Error("x"));
    await t._poeNoDia({ page: "folha00001" });
    assert.deepEqual([t._sheet, t._form.busy, t.avisos.at(-1)], ["cardapiodia", false, "Sem conexão. Tente de novo."]);
    t._setForm({ busy: true });
    await t._poeNoDia({ page: "folha00001" }); // o segundo toque enquanto grava
    assert.equal(t.avisos.length, 1);
    t._form = { bloco: "apagado001", nome: "Hoje" };
    assert.equal(text(t._renderCardapioDia()).trim(), "Hoje");
  });
});

describe("no servidor de verdade", () => {
  it("grava o dia, todas as telas ouvem e o CorrerIA sabe que há um cardápio", async () => {
    const dir = tmpDir("memoria-serv-");
    const c = await ligar(casa(Date.now()), { dir, env: { MEMORIA_NB_OLHAR_MS: "60" } });
    const ana = await c.tela("u-ana");
    const beto = await c.tela("u-beto");
    await ana("settings/save", { app: { correria: true } });
    const recursos = () => JSON.parse(fs.readFileSync(path.join(dir, "share", "memoria", "correria.json"), "utf8")).recursos.cardapio;
    assert.equal(recursos(), false);
    const b = await ana("block/save", { block: { id: "mercado0001", cardapio: true } });
    assert.equal(b.cardapio, true);
    const dia = semana(new Date())[0].dia;
    const r = await ana("cardapio/dia", { block_id: b.id, dia, escolha: { txt: "Pizza" } });
    assert.deepEqual(r.menu, { [dia]: { txt: "Pizza" } });
    const ate = async (tem) => {
      for (const fim = Date.now() + 5000; Date.now() < fim; await new Promise((x) => setTimeout(x, 20))) if (tem()) return true;
      return false;
    };
    assert.ok(await ate(() => beto.avisos.some((x) => x.kind === "block" && x.block.menu && x.block.menu[dia].txt === "Pizza")), "a outra tela ouve");
    assert.ok(await ate(() => recursos() === true), "o CorrerIA sabe");
    await assert.rejects(ana("cardapio/dia", { block_id: b.id, dia: "ontem", escolha: null }), /dia inválido/);
    assert.equal("menu" in (await ana("cardapio/dia", { block_id: b.id, dia, escolha: null })), false);
  });
});
