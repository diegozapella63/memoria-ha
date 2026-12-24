// MemorIA 1.110.9 (o dono: "as cores devem mudar somente do botão... o tema é o que prevalece, as cores das categorias,
// listas, etc.. serve somente para o botão e em lugares onde essa lista é visualizada como informação"): a janela não leva
// a cor do bloco nem da categoria; a cor fica nos botões dos blocos e das categorias e nas amostras, cada um com o seu style.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const src = readFileSync(new URL("../frontend/src/memoria-app.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");

describe("1.110.9: a cor do bloco só no botão, a janela com a cor do app", () => {
  it("a janela (.sheet) sem a cor do bloco ou da categoria", () => {
    const janela = /<div class="sheet [^\n]*role="dialog"[^\n]*>/.exec(src)[0];
    assert.doesNotMatch(janela, /style=|--rv-accent/, janela);
    const i = src.indexOf("\n  _renderSheet() {");
    const corpo = src.slice(i, src.indexOf("\n  }\n", i));
    assert.doesNotMatch(corpo, /--rv-accent/, "nada troca a cor do app na janela");
  });
  it("os botões dos blocos e das categorias e as amostras continuam na cor de cada um", () => {
    assert.match(src, /<button class="pick list \$\{f\.target === b\.id \? "on" : ""\}" style=\$\{this\._cv\(b\)\} @click/);
    assert.match(src, /style=\$\{colorVars\(colorById\(c\.color\) \|\| colorById\("grafite"\), this\._dark\)\}/);
    // 1.117.0: as cores em botões com o nome (o colorPicker do look.js), cada um com a sua
    assert.match(src, /\$\{colorPicker\(\{ palette: PALETTE, value: f\.color, rotulo: "Cor da capa", /);
    assert.match(src, /\$\{colorPicker\(\{ palette: PALETTE, value: f\.color, rotulo: "Cor", /);
  });
});
