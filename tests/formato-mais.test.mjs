// O negrito, o maior e as cores da folha (memoria/rootfs/app/lib/format.js), os casos de canto: o texto vazio, a seleção
// de várias linhas com uma em branco, o cursor encostado numa parte já marcada e o Maior em cada linha.
import { test } from "node:test";
import assert from "node:assert/strict";
import { hasFormat, parseFormat, formatText, formatAt } from "../memoria/rootfs/app/lib/format.js";

test("sem texto: nada marcado; o negrito põe as marcas com o cursor no meio, para escrever", () => {
  assert.equal(hasFormat(null), false);
  assert.equal(hasFormat("**Ana**"), true);
  assert.equal(hasFormat("{verde:Beto}"), true);
  assert.deepEqual(parseFormat(null), []);
  assert.deepEqual(parseFormat(undefined, 3), []);
  assert.deepEqual(formatText(null, 0, 0, "negrito"), { text: "****", s: 2, e: 2 });
  assert.deepEqual(formatAt(null, 0, "negrito"), { text: "****", s: 2, e: 2 });
});

test("a cor em várias linhas: cada pedaço com texto ganha a cor, a linha em branco e os espaços em volta ficam", () => {
  assert.deepEqual(formatText("Ana\n\n  Beto ", 0, 11, "vermelho"), { text: "{vermelho:Ana}\n\n  {vermelho:Beto} ", s: 0, e: 33 });
});

test("o cursor encostado numa parte marcada, mas tocando outra palavra: marca a palavra dele, não desfaz a outra", () => {
  assert.deepEqual(formatAt("x**Ana**", 1, "negrito"), { text: "**x****Ana**", s: 3, e: 3 });
  assert.deepEqual(formatAt("**Ana**y", 7, "negrito"), { text: "**Ana****y**", s: 9, e: 9 });
  assert.deepEqual(formatAt(`x{vermelho:Ana}`, 1, "laranja"), { text: "{laranja:x}{vermelho:Ana}", s: 10, e: 10 });
  // encostado só num espaço: a parte é dele, e o negrito sai
  assert.deepEqual(formatAt(" **Ana**", 1, "negrito"), { text: " Ana", s: 1, e: 1 });
});

test("Maior é para um título: a linha toda do cursor, no meio, no fim, com espaços antes ou em branco", () => {
  assert.deepEqual(formatAt("Ana\nBeto\nCris", 5, "maior"), { text: "Ana\n++Beto++\nCris", s: 7, e: 7 });
  assert.deepEqual(formatAt("Ana\nBeto", 6, "maior"), { text: "Ana\n++Beto++", s: 8, e: 8 });
  // o cursor nos espaços antes do título fica onde estava
  assert.deepEqual(formatAt("Ana\n  Beto", 4, "maior"), { text: "Ana\n  ++Beto++", s: 4, e: 4 });
  // a linha em branco: as marcas para escrever
  assert.deepEqual(formatAt("Ana\n\nBeto", 4, "maior"), { text: "Ana\n++++\nBeto", s: 6, e: 6 });
});
