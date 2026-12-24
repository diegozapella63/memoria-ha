// 1.77.0 (o dono: "o check de seleção de cada linha fique em um lugar só na esquerda"): no Selecionar do Buscar, a
// marca de cada linha (.sel-mark, o círculo do busca.js) é o primeiro filho do botão, antes do ícone do bloco (.tile).
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");

describe("Selecionar: a marca de cada linha à esquerda (1.77.0)", () => {
  it("a .sel-mark vem antes do .tile na linha do Selecionar", () => {
    const i = src.indexOf('<button class="row block-row selr');
    assert.ok(i > 0, "a linha do Selecionar");
    const linha = src.slice(i, src.indexOf("</button>", i));
    const marca = linha.indexOf('class="sel-mark ');
    const tile = linha.indexOf('class="tile"');
    assert.ok(marca > 0 && tile > 0 && marca < tile, "a marca antes do ícone");
  });
});
