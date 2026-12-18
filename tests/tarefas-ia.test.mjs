// MemorIA 1.110.9 (o dono, sobre os nomes que chegam ao Uso da IA do CorrerIA: "precisa ser claro o que é, estamos falando de
// custos"; "pedidos do app é igual escrever banana e mandioca"): o task_name de cada pedido à IA é «MemorIA: » e o nome do tipo
// no Uso da IA (TAREFAS, no lib/ai.js), o mesmo do frontend/src/uso-nomes.js, que a tela mostra.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { TAREFAS, tarefa } from "../memoria/rootfs/app/lib/ai.js";
import { USO_NOMES } from "../frontend/src/uso-nomes.js";

const src = readFileSync(new URL("../memoria/rootfs/app/lib/ai.js", import.meta.url), "utf8");

describe("1.110.9: o nome de cada pedido à IA", () => {
  it("os nomes do servidor são os da tela", () => {
    assert.deepEqual(TAREFAS, USO_NOMES);
    assert.equal(tarefa("conversa"), "MemorIA: Conversa por chat");
    assert.equal(tarefa("outro"), "MemorIA: Ler mensagem colada", "um tipo sem nome: o da mensagem");
  });

  it("todo pedido usa o tarefa(), sem nome solto", () => {
    const nomes = [...src.matchAll(/task_name: ([^,]+),/g)].map((m) => m[1]);
    assert.equal(nomes.length, 2);
    assert.deepEqual(nomes.filter((x) => !x.startsWith("tarefa(")), []);
  });

  it("cada nome cabe inteiro no Uso da IA do CorrerIA", () => {
    for (const nome of Object.values(TAREFAS)) {
      // o CorrerIA tira a pontuação, corta depois de 40 letras e tira o nome próprio depois de «de», «do», «na»…
      assert.ok(nome.replace(/[^\p{L}\p{N} ]/gu, "").length <= 40, nome);
      assert.doesNotMatch(nome, /\s(?:de|da|do|das|dos|na|no|em)\s+\p{Lu}/u, nome);
    }
  });
});
