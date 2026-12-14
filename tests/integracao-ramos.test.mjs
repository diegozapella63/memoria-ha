// Os cantos do blocosDaCasa (o seletor de blocos da Tela cheia da CronologIA) e do anotacoesDoItem (a ficha de um item
// do InventarIA): sem dados, sem nome, sem ordem, sem cor, papel que não existe, a letra normal, folha sem texto, texto
// comprido e só as marcas. Pessoas e blocos inventados.
import { test } from "node:test";
import assert from "node:assert/strict";
import { blocosDaCasa, anotacoesDoItem, MAX_TEXT_OUT, MAX_BLOCOS_OUT } from "../memoria/rootfs/app/lib/integracao.js";

test("blocosDaCasa sem dados: nenhum bloco", () => {
  assert.deepEqual(blocosDaCasa(null), []);
  assert.deepEqual(blocosDaCasa({}), []);
  assert.deepEqual(blocosDaCasa({ blocks: [] }, { person: "Ana" }), []);
});

test("blocosDaCasa: os sem ordem no fim, por nome; sem cor, lilás; papel que não existe, pautado; a letra normal", () => {
  const data = {
    app: { hand: false },
    blocks: [{ id: "z" }, { id: "c", name: "Caderno C" }, { id: "a", name: "Caderno A" }, { id: "o", name: "Zebra", order: 0, paper: "papiro", color: "azul" }],
    pages: [{ id: "f1", block: "a", created: 1 }],
  };
  const out = blocosDaCasa(data);
  assert.deepEqual(out.map((b) => b.bloco_id), ["o", "z", "a", "c"]);
  assert.deepEqual(out.map((b) => [b.cor, b.papel, b.letra]), [["azul", "pautado", "normal"], ["lilas", "pautado", "normal"], ["lilas", "pautado", "normal"], ["lilas", "pautado", "normal"]]);
  const a = out.find((b) => b.bloco_id === "a");
  assert.deepEqual([a.folha_id, a.titulo, a.texto, "texto_formatado" in a], ["f1", "", "", false], "a folha sem texto");
  assert.equal(out.find((b) => b.bloco_id === "c").folha_id, null, "sem folha");
  assert.equal(blocosDaCasa({ blocks: [{ id: "x", name: "X" }] })[0].letra, "mao", "sem o app: a letra de mão");
});

test("blocosDaCasa: «De quem é» desligado mostra os de todos; até MAX_BLOCOS_OUT", () => {
  const data = { app: { owners_off: true }, blocks: [{ id: "b1", name: "Da Ana", owner: "Ana" }, { id: "b2", name: "Do Beto", owner: "Beto" }] };
  assert.deepEqual(blocosDaCasa(data, { person: "Ana" }).map((b) => b.bloco_id), ["b1", "b2"]);
  const muitos = { blocks: Array.from({ length: MAX_BLOCOS_OUT + 5 }, (_, i) => ({ id: `b${i}`, name: `Bloco ${String(i).padStart(3, "0")}` })) };
  assert.equal(blocosDaCasa(muitos).length, MAX_BLOCOS_OUT);
});

test("blocosDaCasa: o texto comprido é cortado com reticências, e o formatado também", () => {
  const linha = "Ana anotou mais uma linha da lista de compras.";
  const longo = Array.from({ length: 60 }, () => linha).join("\n");
  const data = { blocks: [{ id: "b", name: "Compras" }], pages: [{ id: "p", block: "b", created: 1, text: `**Lista**\n${longo}` }] };
  const [b] = blocosDaCasa(data);
  assert.equal(b.texto.length, MAX_TEXT_OUT);
  assert.ok(b.texto.endsWith("…"));
  assert.ok(b.texto_formatado.startsWith("**Lista**") && b.texto_formatado.endsWith("…"));
  // uma linha só, comprida e com marca: não dá para cortar no fim de uma linha, e o formatado não vai
  const uma = blocosDaCasa({ blocks: [{ id: "b", name: "B" }], pages: [{ id: "p", block: "b", created: 1, text: `**${"x".repeat(MAX_TEXT_OUT + 10)}**` }] })[0];
  assert.equal("texto_formatado" in uma, false);
});

test("anotacoesDoItem: sem folhas, sem nome, sem cor, sem data; o trecho comprido cortado; a letra normal", () => {
  const resto = Array.from({ length: 30 }, (_, i) => `palavra${i}`).join(" ");
  const data = {
    app: { hand: false },
    blocks: [
      { id: "b1", equips: ["furadeira"] },
      { id: "b2", name: "Manual", equips: ["furadeira"], paper: "liso", updated: "não é número" },
      { id: "b3", name: "Outro item", equips: "furadeira" },
    ],
    pages: [{ id: "p1", block: "b2", text: `Como usar\n${resto}`, updated: 5 }, { id: "p2", block: "b2", updated: 3 }],
  };
  const out = anotacoesDoItem(data, "furadeira");
  assert.deepEqual(out.map((x) => x.bloco_id).sort(), ["b1", "b2"], "equips que não é lista não conta");
  const b1 = out.find((x) => x.bloco_id === "b1");
  assert.deepEqual([b1.bloco, b1.cor, b1.folhas, "folha_id" in b1, "titulo" in b1, b1.letra], ["", "lilas", 0, false, false, "normal"]);
  assert.ok(!Number.isNaN(Date.parse(b1.atualizada)), "sem data: agora");
  const b2 = out.find((x) => x.bloco_id === "b2");
  assert.deepEqual([b2.folha_id, b2.titulo, b2.papel, b2.folhas], ["p1", "Como usar", "liso", 2]);
  assert.equal(b2.trecho.length, 140);
  assert.ok(b2.trecho.endsWith("…"));
  assert.deepEqual(anotacoesDoItem({}, "furadeira"), [], "sem blocos");
  const semTexto = anotacoesDoItem({ blocks: [{ id: "b", name: "B", equips: ["x"] }], pages: [{ id: "p", block: "b", updated: 1 }] }, "x")[0];
  assert.deepEqual([semTexto.folha_id, "titulo" in semTexto, "trecho" in semTexto, "texto" in semTexto], ["p", false, false, false]);
});
