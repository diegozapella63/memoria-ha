import test from "node:test";
import assert from "node:assert/strict";
import { blocosDaCasa } from "../memoria/rootfs/app/lib/integracao.js";

test("blocosDaCasa devolve blocos não arquivados com última folha e respeita pessoa", () => {
  const data = {
    app: { hand: true },
    blocks: [
      { id: "b1", name: "Receitas", color: "verde", paper: "pautado", order: 1 },
      { id: "b2", name: "Treino Ana", color: "azul", paper: "liso", owner: "Ana", order: 0 },
      { id: "b3", name: "Antigo", color: "lilas", archived: 1700000000000, order: 2 },
    ],
    pages: [
      { id: "p1", block: "b1", text: "Bolo simples\nFarinha e ovos", created: 10 },
      { id: "p2", block: "b1", text: "**Jantar**\nSopa de legumes", created: 20 },
      { id: "p3", block: "b2", text: "Corrida 5 km", created: 15 },
    ],
  };
  const todos = blocosDaCasa(data);
  assert.deepEqual(todos.map((x) => x.bloco_id), ["b2", "b1"]);
  assert.equal(todos[1].folha_id, "p2");
  assert.equal(todos[1].titulo, "Jantar");
  assert.ok(todos[1].texto_formatado.includes("**Jantar**"));

  const beto = blocosDaCasa(data, { person: "Beto" });
  assert.deepEqual(beto.map((x) => x.bloco_id), ["b1"]);
});
