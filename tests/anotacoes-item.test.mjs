// 1.86.0 e 1.88.0: as anotações de um item do InventarIA (anotacoesDoItem, a rota das anotações). Na 1.88.0 (o dono, no
// InventarIA: "mostrar no padrão de caderno aqui bonitinho para poder efetuar a leitura"), o texto da folha vai junto.
import { test } from "node:test";
import assert from "node:assert/strict";
import { anotacoesDoItem, MAX_FOLHA } from "../memoria/rootfs/app/lib/integracao.js";

const data = {
  blocks: [
    { id: "b1", name: "Geladeira", color: "azul", equips: ["geladeira"], updated: 1000 },
    { id: "b2", name: "Velho", equips: ["geladeira"], updated: 500, archived: true },
    { id: "b3", name: "Outro", equips: ["tv"], updated: 2000 },
    { id: "b4", name: "Vazio", equips: ["geladeira"], updated: 3000 },
  ],
  pages: [
    { id: "p1", block: "b1", updated: 900, text: "Antiga\nnada" },
    { id: "p2", block: "b1", updated: 1500, text: "\nTroca do filtro\n  Ana trocou   o filtro.\n\n\n\nO próximo em março.  \n" },
    { id: "p3", block: "b2", updated: 400, text: "Só o título" },
    { id: "p4", block: "b3", updated: 2000, text: "Da TV\ntexto" },
  ],
};

test("anotacoesDoItem: os blocos do item, a última folha, o título, o trecho e o texto com as linhas", () => {
  const out = anotacoesDoItem(data, "geladeira");
  assert.deepEqual(out.map((a) => a.bloco_id), ["b4", "b1", "b2"], "o mudado por último primeiro, o arquivado no fim");
  const b1 = out[1];
  assert.equal(b1.folhas, 2);
  assert.equal(b1.folha_id, "p2");
  assert.equal(b1.titulo, "Troca do filtro");
  assert.equal(b1.trecho, "Ana trocou o filtro. O próximo em março.");
  assert.equal(b1.texto, "Ana trocou o filtro.\n\nO próximo em março.", "as linhas ficam, uma vazia no máximo");
  assert.equal(b1.cor, "azul");
  const b2 = out[2];
  assert.equal(b2.titulo, "Só o título");
  assert.equal("texto" in b2, false, "sem nada depois do título, sem o texto");
  assert.equal(b2.arquivado, true);
  const b4 = out[0];
  assert.deepEqual([b4.folhas, "folha_id" in b4, "titulo" in b4, "texto" in b4], [0, false, false, false]);
  assert.equal(b4.cor, "lilas");
});

test("1.89.0: anotacoesDoItem leva o papel do bloco e a Letra de mão, como os trechos do Agora", () => {
  const d = (paper, app) => ({ app, blocks: [{ id: "b", name: "B", paper, equips: ["x"], updated: 1 }], pages: [] });
  assert.deepEqual(["liso", "quadriculado", "pontilhado", "pautado"].map((p) => anotacoesDoItem(d(p), "x")[0].papel), ["liso", "quadriculado", "pontilhado", "pautado"]);
  assert.equal(anotacoesDoItem(d(undefined), "x")[0].papel, "pautado", "sem papel escolhido, o pautado de sempre");
  assert.equal(anotacoesDoItem(d("papiro"), "x")[0].papel, "pautado", "um que não existe, também");
  assert.equal(anotacoesDoItem(d("liso"), "x")[0].letra, "mao", "a Letra de mão de início");
  assert.equal(anotacoesDoItem(d("liso", { hand: false }), "x")[0].letra, "normal");
});

test("anotacoesDoItem: o texto longo para em MAX_FOLHA, com as reticências", () => {
  const longo = { blocks: [{ id: "b", name: "B", equips: ["x"], updated: 1 }], pages: [{ id: "p", block: "b", updated: 1, text: `T\n${"a".repeat(MAX_FOLHA + 50)}` }] };
  const t = anotacoesDoItem(longo, "x")[0].texto;
  assert.equal(t.length, MAX_FOLHA);
  assert.ok(t.endsWith("…"));
});
