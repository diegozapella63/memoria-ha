// MemorIA 1.119.0: procurar por palavras (Folhas, a barra lateral, a busca rápida e o memoria_buscar do CorrerIA): «ração rex»
// acha «Ração do Rex», e a folha com a frase como foi escrita vem antes. As regras (achou e ondeAchou, lib/writing.js) valem na
// tela e nas ferramentas; o que a tela marca em cada resultado é o marcas (frontend/src/util.js). Dados inventados.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { achou, ondeAchou } from "../memoria/rootfs/app/lib/writing.js";
import { callTool } from "../memoria/rootfs/app/lib/ferramentas.js";
import { Store } from "../memoria/rootfs/app/lib/store.js";
import { foldKeepLength, marcas } from "../frontend/src/util.js";
import { tmpDir } from "./_helpers.mjs";

/** Os pedaços marcados do texto. */
const marcado = (text, q) => marcas(text, q).map(([de, ate]) => text.slice(de, ate));

describe("achou: a folha tem o que se procura", () => {
  it("todas as palavras, em qualquer lugar e ordem, sem acento nem maiúscula; a frase inteira vale mais", () => {
    assert.equal(achou("☐ Ração do Rex\n☐ Sabão", "ração rex"), 1);
    assert.equal(achou("☐ Ração do Rex\n☐ Sabão", "REX racao"), 1, "noutra ordem");
    assert.equal(achou("Ração\nPassear com o Rex", "ração rex"), 1, "em linhas diferentes");
    assert.equal(achou("Comprar ração  Rex", " Ração   rex "), 2, "a frase, com os espaços juntos");
    assert.equal(achou("Bolo da vó", "bolo"), 2, "uma palavra só");
    assert.equal(achou("Ração do Rex", "ração gato"), 0, "falta uma");
  });

  it("sem nada para procurar, nada", () => {
    for (const [text, q] of [["Bolo", ""], ["Bolo", "   "], ["", "bolo"], [null, "bolo"], ["Bolo", null]]) assert.equal(achou(text, q), 0, JSON.stringify([text, q]));
  });
});

describe("ondeAchou: o trecho que aparece embaixo do título", () => {
  const resto = "Comprar cenoura e ovos. Receita para domingo, com cobertura.";
  it("a frase; sem ela, a palavra que o título não tem; senão, a mais comprida", () => {
    assert.equal(ondeAchou(resto, "receita para domingo"), resto.indexOf("Receita"));
    assert.equal(ondeAchou(resto, "cenoura domingo", "Bolo de cenoura"), resto.indexOf("domingo"), "a cenoura já está no título");
    assert.equal(ondeAchou(resto, "e domingo"), resto.indexOf("domingo"), "não na letra «e» de Comprar cenoura");
    assert.equal(ondeAchou(resto, "farinha"), -1);
    assert.equal(ondeAchou(resto, ""), -1);
  });
});

describe("marcas: o que fica marcado no resultado", () => {
  it("a frase inteira onde ela está; sem ela, cada palavra", () => {
    assert.deepEqual(marcado("Ração do Rex", "racao rex"), ["Ração", "Rex"]);
    assert.deepEqual(marcado("Bolo de cenoura e bolo de fubá", "bolo de"), ["Bolo de", "bolo de"]);
    assert.deepEqual(marcado("Bolo", "pão"), []);
    assert.deepEqual(marcado("Bolo", ""), []);
  });

  it("uma palavra de até duas letras só marca sozinha", () => {
    assert.deepEqual(marcado("A cidade da vó, com bolo de lá", "bolo vó de"), ["vó", "bolo", "de"]);
  });

  it("duas palavras no mesmo lugar: uma marca só", () => {
    assert.deepEqual(marcado("Bolinhos", "bolinho linhos"), ["Bolinhos"]);
  });

  it("um emoji antes não empurra a marca", () => {
    assert.equal(foldKeepLength("🛒 Pão").length, "🛒 Pão".length);
    assert.deepEqual(marcado("🛒🐶 Ração do Rex", "ração"), ["Ração"]);
    assert.deepEqual(marcado("🛒🐶 Ração do Rex", "rex ração"), ["Ração", "Rex"]);
  });
});

describe("memoria_buscar", () => {
  it("acha as folhas com todas as palavras, a da frase primeiro, mesmo a mais antiga", () => {
    const dir = tmpDir("memoria-procurar-");
    const dia = (n) => new Date(2026, 10, n, 9).getTime();
    const pg = (id, text, n) => ({ id, block: "mercado0001", text, times: [], created: dia(n), updated: dia(n) });
    fs.writeFileSync(
      path.join(dir, "memoria.json"),
      JSON.stringify({
        version: 1,
        blocks: [{ id: "mercado0001", name: "Mercado", color: "verde", paper: "pautado", periods: [], times: [], order: 0, created: dia(1), updated: dia(1) }],
        pages: [pg("pg000000001", "Lista\nração rex, a de 10 kg", 1), pg("pg000000002", "☐ Ração do Rex\n☐ Sabão", 2), pg("pg000000003", "Ração do gato", 3), pg("pg000000004", "Rex\nVacina na sexta; levar ração", 4)],
      }),
    );
    const store = new Store(dir, { info() {}, warn() {}, error() {} });
    const r = JSON.parse(callTool("buscar", { texto: "ração rex" }, { store, now: new Date(2026, 10, 8, 10) }).texto);
    assert.deepEqual(r.folhas.map((f) => f.id), ["pg000000001", "pg000000004", "pg000000002"]);
    assert.equal(r.encontradas, 3);
  });
});
