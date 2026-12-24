// MemorIA 1.118.0 (a revisão da primeira versão; o dono: "quando eu escrevo tipo balança e aperto para seta para baixo,
// deveria navegar entre os itens, o tab não pode navegar dentro deles e sim somente ir para a próxima"): as listas de cada
// busca, marcadas para o teclas.js: o cartão (data-resultados) e a linha (data-resultado). Em todas, o primeiro botão da
// linha é o que abre o bloco, a folha ou a categoria; o lápis vem depois.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const tem = (...trechos) => trechos.forEach((t) => assert.ok(src.includes(t), t));

describe("as listas que as setas percorrem a partir da busca", () => {
  it("a lateral do computador", () => tem('<div class="side-lists" data-resultados>', '<button class="side-list" data-resultado '));

  it("os blocos: as capas, a lista e os arquivados", () => {
    tem('<div class="shelf" data-resultados>', '<div class="capa" data-resultado ', '<div class="panel shelf-list" data-resultados>', '<div class="panel arch-panel" data-resultados>', '<button class="row arch-row" data-resultado ');
    assert.equal(src.match(/<div class="bl-linha"[^>]*/g).filter((t) => !t.includes("data-resultado")).length, 0, "toda linha de bloco");
  });

  it("o Buscar (as folhas e os blocos), também no Selecionar, e as Categorias", () => {
    tem('<div class="panel" data-resultados>', '<div class="panel shelf-list search-blocks" data-resultados>', '<button class="row cat-row" data-resultado ', 'id="cats-ativas" data-resultados>', 'id="cats-inativas" data-inicio-fechado data-resultados>');
    assert.match(src, /<button class="row block-row selr \$\{on \? "on" : ""\}" data-resultado /);
  });

  it("o lápis vem depois do que abre", () => {
    for (const nome of ["_renderCovers", "_renderShelfList"]) {
      const i = src.indexOf(`\n  ${nome}(`);
      const m = src.slice(i, src.indexOf("\n  }\n", i));
      assert.ok(m.indexOf("_lapis(") > m.indexOf("data-resultado "), nome);
    }
  });
});
