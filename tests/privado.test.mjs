// 1.133.0 (a ideia ME-N02): a chave Só eu vejo do bloco. O filtro (privado.js), o armazém, e o servidor de verdade com duas telas (a Ana é
// u-ana, o Beto é u-beto): o que cada um recebe, o que é recusado e o que sai por fora. Uma casa inventada.
import { after, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { avisoPara, comOsDosOutros, deFora, escondido, historicoPara, ocultos, vistos } from "../memoria/rootfs/app/lib/privado.js";
import { chaveItem } from "../memoria/rootfs/app/lib/graficos.js";
import { normalize, Store } from "../memoria/rootfs/app/lib/store.js";
import { readZip } from "../memoria/rootfs/app/lib/zip.js";
import { casa } from "./fixtures/casa.mjs";
import { fakeLog, tmpDir } from "./_helpers.mjs";
import { ate, fechar, ligar } from "./_servidor.mjs";

after(fechar);
const [IDEIAS, FERIAS, MERCADO, LISTA] = ["ideias00001", "pg000000005", "mercado0001", "pg000000001"];

/** A casa inventada com o bloco Ideias soltas só da Ana. */
function comDiario(so = "u-ana") {
  const data = casa(Date.now());
  Object.assign(data.blocks.find((b) => b.id === IDEIAS), { so, owner: "Ana" });
  const at = `${new Date(Date.now() - 36e5).toISOString().slice(0, 10)}T07:00`;
  return { ...data, marks: { [FERIAS]: { at, lines: ["Praia"] }, [LISTA]: { at, lines: ["Café"] } } };
}
function armazem(data = comDiario()) {
  const s = new Store(tmpDir("memoria-so-"), fakeLog());
  s.replaceAll(data, "teste");
  return s;
}

describe("o que cada login vê", () => {
  it("o dono vê tudo; os outros e quem não é ninguém ficam sem o bloco, as folhas e as marcas dele", () => {
    const d = normalize(comDiario());
    assert.equal(vistos(d, "u-ana"), d, "sem nada a esconder, os próprios dados");
    for (const uid of ["u-beto", "", undefined]) {
      const v = vistos(d, uid);
      assert.deepEqual([v.blocks.some((b) => b.id === IDEIAS), v.pages.some((p) => p.block === IDEIAS), FERIAS in v.marks, v.blocks.length, v.pages.length], [false, false, false, 3, 4]);
      assert.equal(v.categories, d.categories);
    }
    assert.deepEqual([...ocultos(d, "u-beto")], [IDEIAS]);
    assert.deepEqual(vistos({ blocks: [{ id: "a", so: "u-x" }], pages: [] }).marks, {}, "sem marcas no arquivo");
  });

  it("a folha, o bloco e o apagado com aquele id", () => {
    const s = armazem();
    for (const id of [IDEIAS, FERIAS]) assert.deepEqual([escondido(s, id, "u-beto"), escondido(s, id, "u-ana"), escondido(s, id)], [true, false, true]);
    for (const id of [MERCADO, LISTA, "naoexiste01", "", undefined]) assert.equal(escondido(s, id, "u-beto"), false);
    s.deletePage(FERIAS);
    assert.equal(escondido(s, FERIAS, "u-beto"), true, "a folha apagada");
    s.deleteBlock(IDEIAS);
    assert.deepEqual([IDEIAS, FERIAS].map((id) => escondido(s, id, "u-beto")), [true, true], "o bloco apagado, e a folha apagada antes dele");
    // apagada antes de a chave ser ligada: vale o bloco de agora
    s.deletePage(LISTA);
    s.saveBlock({ id: MERCADO, so: "u-ana" });
    assert.deepEqual([escondido(s, LISTA, "u-beto"), escondido(s, LISTA, "u-ana")], [true, false]);
  });

  it("os avisos: sai para quem deixou de ver, volta para quem passou a ver, e nada além disso", () => {
    const d = normalize(comDiario());
    const b = d.blocks.find((x) => x.id === IDEIAS), p = d.pages.find((x) => x.id === FERIAS), m = d.blocks[0];
    const beto = (e, antes) => avisoPara(e, d, "u-beto", antes);
    const ligou = { kind: "block", block: b };
    assert.deepEqual(beto(ligou), { kind: "block_deleted", id: IDEIAS, pages: [] });
    assert.equal(beto(ligou, { so: "u-ana" }), null, "já não via: nem o nome novo chega");
    assert.equal(avisoPara(ligou, d, "u-ana", {}), ligou);
    assert.equal(beto({ kind: "block_restored", block: b, pages: [p] }), null);
    assert.equal(beto({ kind: "page", page: p }), null);
    assert.deepEqual(beto({ kind: "page", page: p }, { bloco: MERCADO }), { kind: "page_deleted", id: FERIAS }, "a folha foi do Mercado para o bloco escondido");
    assert.equal(beto({ kind: "page", page: p }, { bloco: IDEIAS }), null);
    assert.equal(beto({ kind: "marks", id: FERIAS, marks: null }), null);
    assert.deepEqual(beto({ kind: "category_deleted", id: "x", blocks: [b, m] }).blocks, [m]);
    assert.equal(beto({ kind: "reset", data: d }).data.blocks.length, 3);
    for (const e of [{ kind: "block", block: m }, { kind: "block_restored", block: m, pages: [] }, { kind: "page", page: d.pages[0] }, { kind: "marks", id: LISTA }, { kind: "settings" }]) assert.equal(beto(e), e);
    // desligou: quem não via recebe o bloco inteiro
    const aberto = normalize({ ...comDiario(), blocks: comDiario().blocks.map(({ so, ...x }) => x) });
    const volta = avisoPara({ kind: "block", block: aberto.blocks.find((x) => x.id === IDEIAS) }, aberto, "u-beto", { so: "u-ana" });
    assert.deepEqual([volta.kind, volta.pages.length, Object.keys(volta.marks)], ["block_restored", 2, [FERIAS]]);
    assert.equal(avisoPara({ kind: "block", block: m }, { blocks: [m], pages: [d.pages[0]] }, "u-beto", { so: "u-ana" }).pages.length, 1, "sem marcas no arquivo");
  });

  it("o histórico dos Gráficos sem o bloco escondido", () => {
    const d = normalize(comDiario());
    const hist = { desde: "2026-11-01", edicoes: [["2026-11-02", IDEIAS, "Ana", 3], ["2026-11-02", MERCADO, "Ana", 1]], marcas: [["2026-11-02", IDEIAS], ["2026-11-02", MERCADO]], checks: { [chaveItem(FERIAS, "Praia")]: ["2026-11-02"], [chaveItem(LISTA, "Café")]: ["2026-11-02"] } };
    const v = historicoPara(hist, d, "u-beto");
    assert.deepEqual([v.edicoes.map((e) => e[1]), v.marcas.map((e) => e[1]), Object.keys(v.checks)], [[MERCADO], [MERCADO], [chaveItem(LISTA, "Café")]]);
    assert.equal(historicoPara(hist, d, "u-ana"), hist);
  });
});

describe("o armazém", () => {
  it("a chave liga, desliga e volta do arquivo; o que não é um login é recusado", () => {
    const s = armazem(casa(Date.now()));
    assert.equal(s.saveBlock({ id: IDEIAS, so: "u-ana", nb: true, nb_auto: true }).so, "u-ana");
    assert.deepEqual([s.block(IDEIAS).nb, s.block(IDEIAS).nb_auto], [undefined, undefined], "não vai para o Gemini Notebook");
    s.saveBlock({ id: IDEIAS, nb: true });
    assert.equal(s.block(IDEIAS).nb, undefined, "nem ligando depois");
    assert.equal(normalize(JSON.parse(JSON.stringify(s.data))).blocks.find((b) => b.id === IDEIAS).so, "u-ana");
    assert.throws(() => s.saveBlock({ id: IDEIAS, so: "um login" }), /login inválido/);
    s.saveBlock({ id: IDEIAS, so: "" });
    assert.equal("so" in s.block(IDEIAS), false);
    assert.equal("so" in normalize({ ...casa(), blocks: [{ id: IDEIAS, name: "X", so: "<b>" }] }).blocks[0], false);
  });

  it("de fora (o CorrerIA, os sensores), o bloco não existe, nem para gravar", () => {
    const s = armazem(), f = deFora(s);
    assert.deepEqual([f.data.blocks.length, f.block(IDEIAS), f.page(FERIAS), f.block(MERCADO).name, f.page(LISTA).id], [3, undefined, undefined, "Mercado", LISTA]);
    for (const fn of [() => f.savePage({ id: FERIAS, text: "x" }), () => f.savePage({ block: IDEIAS, text: "x" }), () => f.saveBlock({ id: IDEIAS, name: "x" }), () => f.saveMarks(FERIAS, "07:00", [0]), () => f.saveCardapio(IDEIAS, "2026-11-02", {}), () => f.deletePage(FERIAS), () => f.deleteBlock(IDEIAS)])
      assert.throws(fn, /bloco não existe/);
    assert.equal(f.savePage({ id: LISTA, text: "Leite" }).text, "Leite");
    assert.equal(s.page(LISTA).text, "Leite", "grava no armazém de verdade");
    assert.equal(f.saveCategory({ name: "Escola" }).name, "Escola");
    assert.equal(f.dir, s.dir, "o que não é função passa direto");
  });

  it("trocar tudo não apaga o que é só de outra pessoa; o que é de quem trocou segue o arquivo", () => {
    const s = armazem();
    const arquivo = { ...casa(Date.now()), categories: [], blocks: [{ id: "novo0000001", name: "Novo" }], pages: [{ id: "pgnova00001", block: "novo0000001", text: "oi" }] };
    s.saveBlock({ id: IDEIAS, category: "catcasa0001" });
    s.replaceAll(arquivo, "teste", "u-beto");
    assert.deepEqual([s.data.blocks.map((b) => b.name), s.data.pages.length, "category" in s.block(IDEIAS), FERIAS in s.data.marks], [["Novo", "Ideias soltas"], 3, false, true]);
    s.replaceAll(arquivo, "teste", "u-ana");
    assert.deepEqual(s.data.blocks.map((b) => b.name), ["Novo"]);
    const d = normalize(comDiario());
    assert.equal(comOsDosOutros(d, d, "u-beto"), d, "o arquivo já tem o bloco: vale o do arquivo");
    const semMarcas = comOsDosOutros({ ...d, blocks: [], pages: [], marks: undefined }, { ...d, marks: undefined, blocks: d.blocks.map((b) => (b.id === IDEIAS ? { ...b, category: "catcasa0001" } : b)) }, "u-beto");
    assert.deepEqual([semMarcas.blocks[0].category, semMarcas.marks], ["catcasa0001", {}], "a categoria que o arquivo tem fica");
  });
});

describe("no servidor", () => {
  it("a Ana liga: some para o Beto na hora, não volta por lugar nenhum, e ao desligar volta inteiro", async () => {
    const c = await ligar({ ...casa(Date.now()), app: { correria: true, notebook: true } });
    const [ana, beto, ninguem] = [await c.tela("u-ana"), await c.tela("u-beto"), await c.tela()];
    const de = (tela, kind) => tela.avisos.filter((e) => e.kind === kind);
    assert.deepEqual([(await ana("bootstrap")).user.login, (await ninguem("bootstrap")).user.login], [true, false]);
    const salvo = await ana("block/save", { block: { id: IDEIAS, so: true, owner: "Beto" } });
    assert.deepEqual([salvo.so, salvo.owner], ["u-ana", "Ana"], "o servidor põe o login de quem ligou e o bloco fica dela");
    await ate(() => de(beto, "block_deleted").length && de(ninguem, "block_deleted").length && de(ana, "block").length);
    assert.equal(de(beto, "block").length, 0);

    // a tela dos outros
    for (const t of [beto, ninguem]) {
      const { data } = await t("bootstrap");
      assert.equal(JSON.stringify(data).includes("férias"), false);
      assert.equal(data.blocks.length, 3);
    }
    assert.equal((await ana("bootstrap")).data.blocks.length, 4);

    // com o id na mão, nada passa
    const nao = (tipo, resto) => assert.rejects(beto(tipo, resto), /não existe mais/, tipo);
    await nao("page/save", { page: { id: FERIAS, text: "oi" } });
    await nao("page/save", { page: { block: IDEIAS, text: "oi" } });
    await nao("page/save", { page: { id: LISTA, block: IDEIAS } });
    await nao("page/delete", { page_id: FERIAS });
    await nao("block/save", { block: { id: IDEIAS, name: "Meu" } });
    await nao("block/save", { block: { id: IDEIAS, so: false } });
    await nao("block/delete", { block_id: IDEIAS });
    await assert.rejects(ninguem("block/save", { block: { id: MERCADO, so: true } }), /com o seu login/);

    // o que ela escreve não chega a ele
    const antes = beto.avisos.length;
    await ana("page/save", { page: { id: FERIAS, text: "Viagem de férias\nSerra em julho" } });
    await ate(() => de(ana, "page").length);
    await ana("block/save", { block: { id: IDEIAS, name: "Diário" } });
    await ate(() => de(ana, "block").length > 1);
    assert.equal(beto.avisos.slice(antes).filter((e) => /^(page|block)/.test(e.kind)).length, 0);

    // o relatório, o exportar e o ZIP, por login
    const pega = async (rota, usuario) => fetch(c.url + rota, { headers: usuario ? { "x-remote-user-id": usuario } : {} });
    for (const rota of ["/relatorio", "/api/export/json", "/api/export/csv"]) {
      assert.match(await (await pega(rota, "u-ana")).text(), /Serra em julho/, rota);
      for (const u of ["u-beto", ""]) assert.doesNotMatch(await (await pega(rota, u)).text(), /Serra em julho|Diário/, rota);
    }
    const zip = async (u) => readZip(Buffer.from(await (await pega("/api/export/zip", u)).arrayBuffer()));
    const temNoZip = (z) => JSON.stringify([...(z instanceof Map ? z : Object.entries(z))].map(([n, d]) => [n, Buffer.from(d.data || d).toString("utf8")])).includes("Serra em julho");
    assert.deepEqual([temNoZip(await zip("u-ana")), temNoZip(await zip("u-beto"))], [true, false]);

    // o CorrerIA, mesmo com a Ana perguntando
    const info = JSON.parse(fs.readFileSync(path.join(c.share, "correria.json"), "utf8"));
    const usa = async (nome, argumentos) => (await (await fetch(`${c.url}/api/integracao/ferramentas`, { method: "POST", headers: { authorization: `Bearer ${info.chave}`, "x-app": "CorrerIA", "content-type": "application/json" }, body: JSON.stringify({ nome, argumentos, pessoa: { id: "person.ana", nome: "Ana" } }) })).json());
    assert.doesNotMatch(JSON.stringify([await usa("resumo", {}), await usa("buscar", { texto: "Serra" })]), /Serra em julho|Diário/);
    assert.ok((await usa("ler_bloco", { bloco: IDEIAS })).erro);

    // o que foi apagado também é só dela
    await ana("page/delete", { page_id: FERIAS });
    assert.deepEqual([(await ana("apagados/list")).length, (await beto("apagados/list")).length], [1, 0]);
    await assert.rejects(beto("apagados/voltar", { item_id: FERIAS }), /não existe mais/);
    await ana("apagados/voltar", { item_id: FERIAS });

    // desligou: volta para todos, com as folhas
    await ana("block/save", { block: { id: IDEIAS, so: false } });
    const volta = await ate(() => de(beto, "block_restored")[0]);
    assert.deepEqual([volta.block.name, volta.block.so, volta.pages.length], ["Diário", undefined, 2]);
    assert.equal((await beto("bootstrap")).data.blocks.length, 4);
    await c.para();
  });

  it("o Importar de quem administra não apaga o bloco só do Beto, e a foto que só está nele não abre para os outros", async () => {
    const c = await ligar(comDiario("u-beto"));
    const [ana, beto] = [await c.tela("u-ana"), await c.tela("u-beto")];
    const com = (u) => ({ headers: { "x-remote-user-id": u } });
    const jpeg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 4, 1, 2, 0xff, 0xc0, 0, 17, 8, 0, 9, 0, 16, 3]), Buffer.alloc(9), Buffer.from([0xff, 0xd9])]);
    const foto = await (await fetch(`${c.url}/api/foto`, { method: "POST", body: jpeg, headers: { "content-type": "image/jpeg", "x-remote-user-id": "u-beto" } })).json();
    const abre = async (u) => (await fetch(`${c.url}/foto/${foto.id}`, com(u))).status;
    assert.equal(await abre("u-ana"), 200, "ainda em folha nenhuma: quem acabou de mandar precisa ver");
    await beto("page/save", { page: { id: FERIAS, text: `Praia [Foto ${foto.id}]` } });
    assert.deepEqual([await abre("u-beto"), await abre("u-ana")], [200, 404]);
    await ana("page/save", { page: { id: LISTA, text: `Bolo [Foto ${foto.id}]` } });
    assert.equal(await abre("u-ana"), 200, "também numa folha que ele vê");

    const arquivo = await (await fetch(`${c.url}/api/export/json`, com("u-ana"))).text();
    const r = await fetch(`${c.url}/api/import`, { method: "POST", body: arquivo, headers: { "content-type": "application/json", "x-remote-user-id": "u-ana" } });
    assert.deepEqual([r.status, (await r.json()).blocks], [200, 3], "conta só o que ele vê");
    assert.deepEqual([(await beto("bootstrap")).data.blocks.length, (await ana("bootstrap")).data.blocks.length], [4, 3]);
    await c.para();
  });
});
